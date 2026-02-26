

/////////////////////////////////////////////////////////////////////


const pool = require('../config/db');

/**
 * 🔒 Verify teacher is assigned to class + subject
 */
const verifyTeacherAssignment = async (teacherId, classId, subjectId) => {
  const { rows } = await pool.query(
    `
    SELECT 1 FROM class_subject_teachers
    WHERE teacher_id = $1 AND class_id = $2 AND subject_id = $3
    `,
    [teacherId, classId, subjectId]
  );
  return rows.length > 0;
};

/**
 * ➕ Create Grade Item (Assignment/Test/Exam)
 */
exports.createGradeItem = async (req, res) => {
  const { name, max_points, due_date, component_id, class_id, subject_id } = req.body;
  const teacherId = req.user.id;

  const allowed = await verifyTeacherAssignment(teacherId, class_id, subject_id);
  if (!allowed) {
    return res.status(403).json({ message: 'Not assigned to this class & subject' });
  }

  const { rows } = await pool.query(
    `
    INSERT INTO grade_items
    (name, max_points, due_date, component_id, class_id, subject_id)
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
    `,
    [name, max_points, due_date, component_id, class_id, subject_id]
  );

  res.status(201).json(rows[0]);
};

/**
 * ✍️ Grade a Student
 */
exports.gradeStudent = async (req, res) => {
  const { student_id, grade_item_id, score, feedback } = req.body;
  const teacherId = req.user.id;

  const { rows: itemRows } = await pool.query(
    `
    SELECT class_id, subject_id FROM grade_items WHERE id = $1
    `,
    [grade_item_id]
  );

  if (!itemRows.length) {
    return res.status(404).json({ message: 'Grade item not found' });
  }

  const { class_id, subject_id } = itemRows[0];

  const allowed = await verifyTeacherAssignment(teacherId, class_id, subject_id);
  if (!allowed) {
    return res.status(403).json({ message: 'Not authorized to grade this subject' });
  }

  const { rows } = await pool.query(
    `
    INSERT INTO student_grades
    (student_id, grade_item_id, score, feedback, teacher_id)
    VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (student_id, grade_item_id)
    DO UPDATE SET score=$3, feedback=$4, updated_at=now()
    RETURNING *
    `,
    [student_id, grade_item_id, score, feedback, teacherId]
  );

  res.json(rows[0]);
};

/**
 * 📊 Teacher – Get Grades by Class & Subject
 */
// 

exports.getGradesForTeacher = async (req, res) => {
  const { classId, subjectId } = req.params;
  const teacherId = req.user.id;

  const allowed = await verifyTeacherAssignment(teacherId, classId, subjectId);
  if (!allowed) return res.status(403).json({ message: 'Access denied' });

  try {
    // 1️⃣ Get students in the class
    const studentsRes = await pool.query(
      "SELECT id, first_name, last_name FROM students WHERE class_id = $1 ORDER BY last_name",
      [classId]
    );
    const students = studentsRes.rows;

    // 2️⃣ Get grade items for the subject
    const itemsRes = await pool.query(
      `SELECT gi.id, gi.name AS grade_item, gi.max_points, gc.name AS component_name, gc.weight
       FROM grade_items gi
       LEFT JOIN grade_components gc ON gi.component_id = gc.id
       WHERE gi.class_id = $1 AND gi.subject_id = $2
       ORDER BY gi.id`,
      [classId, subjectId]
    );
    const gradeItems = itemsRes.rows;

    // 3️⃣ Get existing student grades
    const gradesRes = await pool.query(
      `SELECT student_id, grade_item_id, score FROM student_grades
       WHERE grade_item_id IN (
         SELECT id FROM grade_items WHERE class_id=$1 AND subject_id=$2
       )`,
      [classId, subjectId]
    );
    const gradesData = gradesRes.rows;

    // 4️⃣ Build frontend-friendly structure
    const grades = [];
    students.forEach(student => {
      gradeItems.forEach(item => {
        const grade = gradesData.find(
          g => g.student_id === student.id && g.grade_item_id === Number(item.id)
        );
        grades.push({
          student_id: student.id,
          first_name: student.first_name,
          last_name: student.last_name,
          grade_item_id: item.id,
          grade_item: item.grade_item,
          max_points: item.max_points,
          component_name: item.component_name,
          weight: item.weight,
          score: grade ? grade.score : null
        });
      });
    });

    res.json(grades);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch grades" });
  }
};


/**
 * 👨‍👩‍👧 Parent – View Child Grades
 */
exports.getGradesForParent = async (req, res) => {
  const parentId = req.user.id;

  const { rows } = await pool.query(
    `
    SELECT 
      s.first_name,
      s.last_name,
      sub.name AS subject,
      gi.name AS grade_item,
      sg.score,
      gi.max_points,
      sg.feedback
    FROM students s
    JOIN student_grades sg ON sg.student_id = s.id
    JOIN grade_items gi ON gi.id = sg.grade_item_id
    JOIN subjects sub ON sub.id = gi.subject_id
    WHERE s.parent_id = $1
    ORDER BY sub.name
    `,
    [parentId]
  );

  res.json(rows);
};

/**
 * 🗑️ Delete Grade (Teacher/Admin)
 */
exports.deleteGrade = async (req, res) => {
  const { id } = req.params;

  await pool.query(`DELETE FROM student_grades WHERE id = $1`, [id]);

  res.json({ message: 'Grade deleted' });
};





/**
 * 📘 Get classes & subjects assigned to a teacher
 */
exports.getTeacherAssignments = async (req, res) => {
  const teacherId = req.user.id;

  const { rows } = await pool.query(
    `
    SELECT DISTINCT
      c.id   AS class_id,
      c.name AS class_name,
      s.id   AS subject_id,
      s.name AS subject_name
    FROM class_subject_teachers cst
    JOIN classes c ON c.id = cst.class_id
    JOIN subjects s ON s.id = cst.subject_id
    WHERE cst.teacher_id = $1
    ORDER BY c.name, s.name
    `,
    [teacherId]
  );

  // Split into unique classes & subjects (frontend friendly)
  const classesMap = {};
  const subjectsMap = {};

  rows.forEach(r => {
    classesMap[r.class_id] = { id: r.class_id, name: r.class_name };
    subjectsMap[r.subject_id] = { id: r.subject_id, name: r.subject_name };
  });

  res.json({
    classes: Object.values(classesMap),
    subjects: Object.values(subjectsMap)
  });
};




/**
 * 📚 Get all grade components (Assignment, Test, Exam)
 */
exports.getGradeComponents = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT id, name, weight FROM grade_components ORDER BY name`
  );

  res.json(rows);
};


exports.getGradeItemsForClassSubject = async (req, res) => {
  const { classId, subjectId } = req.params;
  try {
    const { rows } = await pool.query(
      `SELECT gi.id, gi.name, gi.max_points, gi.component_id
       FROM grade_items gi
       WHERE gi.class_id = $1 AND gi.subject_id = $2
       ORDER BY gi.assigned_date DESC, gi.name`,
      [classId, subjectId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch grade items' });
  }
};





// controllers/gradeItemController.js


