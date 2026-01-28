


// // controllers/gradeController.js
// const pool = require('../config/db');

// // Update a grade
// exports.updateGrade = async (req, res) => {
//     const { id } = req.params;
//     const { score, remarks } = req.body;
//     const user = req.user;

//     try {
//         // Validate score
//         if (score < 0 || score > 100) {
//             return res.status(400).json({ error: "Score must be between 0 and 100." });
//         }

//         // Fetch the grade
//         const gradeQuery = await pool.query(`SELECT * FROM grades WHERE id=$1`, [id]);
//         if (gradeQuery.rowCount === 0) return res.status(404).json({ error: 'Grade not found' });

//         const grade = gradeQuery.rows[0];

//         // Role-based access
//         if (user.role === 'teacher') {
//             const teacherCheck = await pool.query(
//                 `SELECT * FROM class_teachers WHERE teacher_id=$1 AND class_id=$2`,
//                 [user.id, grade.class_id]
//             );
//             if (teacherCheck.rowCount === 0) return res.status(403).json({ error: "You can't update this grade." });
//         } else if (user.role !== 'admin') {
//             return res.status(403).json({ error: "You can't update this grade." });
//         }

//         // Update grade
//         const result = await pool.query(
//             `UPDATE grades SET score=$1, remarks=$2 WHERE id=$3 RETURNING *`,
//             [score, remarks, id]
//         );

//         res.json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to update grade' });
//     }
// };

// // Delete a grade
// exports.deleteGrade = async (req, res) => {
//     const { id } = req.params;
//     const user = req.user;

//     try {
//         // Fetch the grade
//         const gradeQuery = await pool.query(`SELECT * FROM grades WHERE id=$1`, [id]);
//         if (gradeQuery.rowCount === 0) return res.status(404).json({ error: 'Grade not found' });

//         const grade = gradeQuery.rows[0];

//         // Role-based access
//         if (user.role === 'teacher') {
//             const teacherCheck = await pool.query(
//                 `SELECT * FROM class_teachers WHERE teacher_id=$1 AND class_id=$2`,
//                 [user.id, grade.class_id]
//             );
//             if (teacherCheck.rowCount === 0) return res.status(403).json({ error: "You can't delete this grade." });
//         } else if (user.role !== 'admin') {
//             return res.status(403).json({ error: "You can't delete this grade." });
//         }

//         // Delete grade
//         await pool.query(`DELETE FROM grades WHERE id=$1`, [id]);
//         res.json({ message: 'Grade deleted successfully', deletedGrade: grade });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to delete grade' });
//     }
// };






// // 1️⃣ Add a grade
// exports.addGrade = async (req, res) => {
//     const { student_id, teacher_id, class_id, subject_id, component_id, score, remarks } = req.body;
//     const user = req.user;

//     try {
//         // Teacher can only add grades for their class
//         if (user.role === 'teacher') {
//             const teacherCheck = await pool.query(
//                 `SELECT * FROM class_teachers WHERE teacher_id=$1 AND class_id=$2`,
//                 [user.id, class_id]
//             );
//             if (teacherCheck.rowCount === 0) return res.status(403).json({ error: "You can't add grade for this class." });
//         } else if (user.role !== 'admin') {
//             return res.status(403).json({ error: "You can't add grades." });
//         }

//         // Validate score
//         if (score < 0 || score > 100) return res.status(400).json({ error: "Score must be between 0 and 100." });

//         const result = await pool.query(
//             `INSERT INTO grades (student_id, teacher_id, class_id, subject_id, component_id, score, remarks)
//              VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
//             [student_id, teacher_id, class_id, subject_id, component_id, score, remarks]
//         );

//         res.status(201).json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Failed to add grade." });
//     }
// };

// // 2️⃣ Get grades for a single student & subject
// exports.getGradesByStudentAndSubject = async (req, res) => {
//     const { student_id, subject_id, class_id } = req.params;
//     const user = req.user;

//     try {
//         // Parents can only view their child’s grades
//         if (user.role === 'parent') {
//             const parentCheck = await pool.query(
//                 `SELECT * FROM students WHERE id=$1 AND parent_id=$2`,
//                 [student_id, user.id]
//             );
//             if (parentCheck.rowCount === 0) return res.status(403).json({ error: "You can't view this student's grades." });
//         }

//         const grades = await pool.query(
//             `SELECT g.*, gc.name AS component_name
//              FROM grades g
//              JOIN grade_components gc ON g.component_id = gc.id
//              WHERE g.student_id=$1 AND g.subject_id=$2 AND g.class_id=$3`,
//             [student_id, subject_id, class_id]
//         );

//         res.json(grades.rows);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Failed to fetch grades." });
//     }
// };

// // 3️⃣ Get class report for a subject
// exports.getGradesByClassAndSubject = async (req, res) => {
//     const { class_id, subject_id } = req.params;

//     try {
//         const grades = await pool.query(
//             `SELECT g.*, s.first_name, s.last_name, gc.name AS component_name
//              FROM grades g
//              JOIN students s ON g.student_id = s.id
//              JOIN grade_components gc ON g.component_id = gc.id
//              WHERE g.class_id=$1 AND g.subject_id=$2
//              ORDER BY s.last_name, s.first_name`,
//             [class_id, subject_id]
//         );

//         res.json(grades.rows);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Failed to fetch class report." });
//     }
// };




// // controllers/gradeController.js
// const pool = require('../config/db');

// // 1. Get full grading grid for a class (students + assignments + grades)
// exports.getGradingGrid = async (req, res) => {
//     const { class_id } = req.params;
//     const user = req.user;

//     try {
//         // Authorization: only teacher of this class or admin
//         if (user.role === 'teacher') {
//             const check = await pool.query(
//                 `SELECT 1 FROM class_teachers WHERE teacher_id = $1 AND class_id = $2`,
//                 [user.id, class_id]
//             );
//             if (check.rowCount === 0) {
//                 return res.status(403).json({ error: "You are not authorized to view grades for this class" });
//             }
//         }

//         // Get students
//         const students = await pool.query(
//             `SELECT id, first_name, last_name 
//              FROM students 
//              WHERE class_id = $1 
//              ORDER BY last_name, first_name`,
//             [class_id]
//         );

//         // Get grade items (assignments) for this class
//         const items = await pool.query(
//             `SELECT 
//                 gi.id, gi.name, gi.max_points, gi.due_date,
//                 gc.name AS component_name, gc.weight AS component_weight
//              FROM grade_items gi
//              LEFT JOIN grade_components gc ON gi.component_id = gc.id
//              WHERE gi.class_id = $1
//              ORDER BY gi.assigned_date DESC, gi.name`,
//             [class_id]
//         );

//         // Get all student grades for this class
//         const gradesResult = await pool.query(
//             `SELECT sg.id, sg.student_id, sg.grade_item_id, sg.score, sg.feedback
//              FROM student_grades sg
//              JOIN grade_items gi ON sg.grade_item_id = gi.id
//              WHERE gi.class_id = $1`,
//             [class_id]
//         );

//         // Map grades: key = student_id + "_" + grade_item_id
//         const gradesMap = {};
//         gradesResult.rows.forEach(row => {
//             const key = `${row.student_id}_${row.grade_item_id}`;
//             gradesMap[key] = {
//                 id: row.id,
//                 score: row.score,
//                 feedback: row.feedback || ''
//             };
//         });

//         res.json({
//             students: students.rows,
//             gradeItems: items.rows,
//             grades: gradesMap
//         });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to load grading grid' });
//     }
// };

// // 2. Bulk save grades (MOST IMPORTANT for teacher UX)
// exports.bulkSaveGrades = async (req, res) => {
//     const { class_id, updates } = req.body; // updates = [{ student_id, grade_item_id, score, feedback }]
//     const user = req.user;

//     try {
//         if (user.role === 'teacher') {
//             const check = await pool.query(
//                 `SELECT 1 FROM class_teachers WHERE teacher_id = $1 AND class_id = $2`,
//                 [user.id, class_id]
//             );
//             if (check.rowCount === 0) return res.status(403).json({ error: "Unauthorized" });
//         }

//         const client = await pool.connect();
//         try {
//             await client.query('BEGIN');

//             let savedCount = 0;
//             for (const update of updates) {
//                 const { student_id, grade_item_id, score, feedback } = update;

//                 // Validate score is not negative
//                 if (score !== null && (score < 0 || score > 1000)) continue; // allow high for flexibility

//                 const existing = await client.query(
//                     `SELECT id FROM student_grades WHERE student_id = $1 AND grade_item_id = $2`,
//                     [student_id, grade_item_id]
//                 );

//                 if (existing.rowCount > 0) {
//                     // Update
//                     await client.query(
//                         `UPDATE student_grades 
//                          SET score = $1, feedback = $2, teacher_id = $3, graded_at = NOW(), updated_at = NOW()
//                          WHERE id = $4`,
//                         [score ?? null, feedback || null, user.id, existing.rows[0].id]
//                     );
//                 } else if (score !== null) {
//                     // Insert only if score is provided
//                     await client.query(
//                         `INSERT INTO student_grades (student_id, grade_item_id, score, feedback, teacher_id)
//                          VALUES ($1, $2, $3, $4, $5)`,
//                         [student_id, grade_item_id, score, feedback || null, user.id]
//                     );
//                 }
//                 savedCount++;
//             }

//             await client.query('COMMIT');
//             res.json({ message: 'Grades saved successfully', saved: savedCount });

//         } catch (e) {
//             await client.query('ROLLBACK');
//             throw e;
//         } finally {
//             client.release();
//         }
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to save grades' });
//     }
// };

// // 3. Add single grade (keep your original logic, updated for new table)
// exports.addGrade = async (req, res) => {
//     const { student_id, grade_item_id, score, feedback } = req.body;
//     const user = req.user;

//     try {
//         // Check if grade item belongs to a class the teacher teaches
//         const itemCheck = await pool.query(
//             `SELECT gi.class_id FROM grade_items gi
//              JOIN class_teachers ct ON gi.class_id = ct.class_id
//              WHERE gi.id = $1 AND ct.teacher_id = $2`,
//             [grade_item_id, user.id]
//         );

//         if (user.role === 'teacher' && itemCheck.rowCount === 0) {
//             return res.status(403).json({ error: "You cannot grade this assignment" });
//         }

//         const result = await pool.query(
//             `INSERT INTO student_grades (student_id, grade_item_id, score, feedback, teacher_id)
//              VALUES ($1, $2, $3, $4, $5)
//              ON CONFLICT (student_id, grade_item_id) 
//              DO UPDATE SET score = $3, feedback = $4, teacher_id = $5, graded_at = NOW()
//              RETURNING *`,
//             [student_id, grade_item_id, score ?? null, feedback || null, user.id]
//         );

//         res.status(201).json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to add/update grade' });
//     }
// };

// // 4. Update single grade
// exports.updateGrade = async (req, res) => {
//     const { id } = req.params;
//     const { score, feedback } = req.body;
//     const user = req.user;

//     try {
//         const grade = await pool.query(`SELECT * FROM student_grades WHERE id = $1`, [id]);
//         if (grade.rowCount === 0) return res.status(404).json({ error: 'Grade not found' });

//         // Check permission via grade_item → class → teacher
//         const permCheck = await pool.query(
//             `SELECT 1 FROM student_grades sg
//              JOIN grade_items gi ON sg.grade_item_id = gi.id
//              JOIN class_teachers ct ON gi.class_id = ct.class_id
//              WHERE sg.id = $1 AND ct.teacher_id = $2`,
//             [id, user.id]
//         );

//         if (user.role === 'teacher' && permCheck.rowCount === 0) {
//             return res.status(403).json({ error: "Not authorized" });
//         }

//         const result = await pool.query(
//             `UPDATE student_grades 
//              SET score = $1, feedback = $2, teacher_id = $3, updated_at = NOW()
//              WHERE id = $4 RETURNING *`,
//             [score ?? null, feedback || null, user.id, id]
//         );

//         res.json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to update grade' });
//     }
// };

// // 5. Delete grade
// exports.deleteGrade = async (req, res) => {
//     const { id } = req.params;
//     const user = req.user;

//     try {
//         const grade = await pool.query(`SELECT * FROM student_grades WHERE id = $1`, [id]);
//         if (grade.rowCount === 0) return res.status(404).json({ error: 'Grade not found' });

//         const permCheck = await pool.query(
//             `SELECT 1 FROM student_grades sg
//              JOIN grade_items gi ON sg.grade_item_id = gi.id
//              JOIN class_teachers ct ON gi.class_id = ct.class_id
//              WHERE sg.id = $1 AND ct.teacher_id = $2`,
//             [id, user.id]
//         );

//         if (user.role === 'teacher' && permCheck.rowCount === 0) {
//             return res.status(403).json({ error: "Not authorized" });
//         }

//         await pool.query(`DELETE FROM student_grades WHERE id = $1`, [id]);
//         res.json({ message: 'Grade deleted successfully' });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to delete grade' });
//     }
// };





// // 6. Get all grades for a single student in a specific class
// exports.getStudentGrades = async (req, res) => {
//     const { student_id, class_id } = req.params;
//     const user = req.user;

//     try {
//         // Authorization checks
//         let allowed = false;

//         if (user.role === 'admin') {
//             allowed = true;
//         }

//         if (user.role === 'teacher') {
//             // Teacher must teach this class
//             const teacherCheck = await pool.query(
//                 `SELECT 1 FROM class_teachers WHERE teacher_id = $1 AND class_id = $2`,
//                 [user.id, class_id]
//             );
//             allowed = teacherCheck.rowCount > 0;
//         }

//         if (user.role === 'parent') {
//             // Parent can only view their own child's grades
//             const parentCheck = await pool.query(
//                 `SELECT 1 FROM students WHERE id = $1 AND parent_id = $2`,
//                 [student_id, user.id]
//             );
//             allowed = parentCheck.rowCount > 0;
//         }

//         if (user.role === 'student' && user.id === student_id) {
//             // Student can view their own grades
//             allowed = true;
//         }

//         if (!allowed) {
//             return res.status(403).json({ error: "You are not authorized to view this student's grades" });
//         }

//         // Verify student is actually in this class
//         const studentCheck = await pool.query(
//             `SELECT first_name, last_name FROM students WHERE id = $1 AND class_id = $2`,
//             [student_id, class_id]
//         );
//         if (studentCheck.rowCount === 0) {
//             return res.status(404).json({ error: "Student not found in this class" });
//         }

//         const studentName = `${studentCheck.rows[0].first_name} ${studentCheck.rows[0].last_name}`;

//         // Get all grade items for the class
//         const itemsResult = await pool.query(
//             `SELECT 
//                 gi.id, gi.name, gi.max_points, gi.due_date,
//                 gc.name AS component_name, gc.weight AS component_weight
//              FROM grade_items gi
//              LEFT JOIN grade_components gc ON gi.component_id = gc.id
//              WHERE gi.class_id = $1
//              ORDER BY gi.assigned_date DESC, gi.name`,
//             [class_id]
//         );

//         // Get all grades for this student
//         const gradesResult = await pool.query(
//             `SELECT sg.grade_item_id, sg.score, sg.feedback, sg.graded_at
//              FROM student_grades sg
//              WHERE sg.student_id = $1`,
//             [student_id]
//         );

//         // Map grades
//         const gradesMap = {};
//         gradesResult.rows.forEach(row => {
//             gradesMap[row.grade_item_id] = {
//                 score: row.score,
//                 feedback: row.feedback,
//                 graded_at: row.graded_at
//             };
//         });

//         // Combine items with grades
//         const gradesWithItems = itemsResult.rows.map(item => ({
//             ...item,
//             student_score: gradesMap[item.id]?.score || null,
//             feedback: gradesMap[item.id]?.feedback || null,
//             graded_at: gradesMap[item.id]?.graded_at || null
//         }));

//         res.json({
//             student_id,
//             student_name: studentName,
//             class_id,
//             grades: gradesWithItems,
//             total_assignments: itemsResult.rowCount,
//             completed_assignments: gradesResult.rowCount
//         });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to fetch student grades' });
//     }
// };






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


