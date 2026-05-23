

const pool = require("../config/db");

const sendNotification = require('../utils/sendNotification');

/**
 * Allowed grading components
 */
const COMPONENTS = ["midterm", "project", "classwork", "homework", "finalExam"];

/**
 * AUTO-SYNC:
 * Sync classes and students from main system into grading tables
 * This function is SAFE to run multiple times (idempotent)
 */
const syncGradingData = async (teacherId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    /* =========================
       1️⃣ SYNC CLASSES
       ========================= */
    await client.query(`
      INSERT INTO grading_classes (
        teacher_id,
        class_id,
        subject_id,
        subject,
        class_name
      )
      SELECT DISTINCT
        cst.teacher_id,
        c.id,
        s.id,
        s.name,
        c.name
      FROM classes c
      JOIN class_subject_teachers cst ON cst.class_id = c.id
      JOIN subjects s ON s.id = cst.subject_id
      WHERE cst.teacher_id = $1
      ON CONFLICT (teacher_id, class_id, subject_id) DO NOTHING
    `, [teacherId]);

    /* =========================
       2️⃣ SYNC STUDENTS
       ========================= */
    await client.query(`
      INSERT INTO grading_students (
        class_id,
        student_id,
        name
      )
      SELECT DISTINCT
        gc.id,
        st.id,
        st.first_name || ' ' || st.last_name
      FROM class_roster cr
      JOIN students st ON st.id = cr.student_id
      JOIN classes c ON c.id = cr.class_id
      JOIN class_subject_teachers cst ON cst.class_id = c.id
      JOIN subjects s ON s.id = cst.subject_id
      JOIN grading_classes gc
        ON gc.teacher_id = cst.teacher_id
       AND gc.class_id = c.id
       AND gc.subject_id = s.id
      WHERE cst.teacher_id = $1
        AND (cr.left_date IS NULL OR cr.left_date > CURRENT_DATE)
      ON CONFLICT (class_id, student_id) DO NOTHING
    `, [teacherId]);

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Grading auto-sync failed:", err);
    throw err;
  } finally {
    client.release();
  }
};

/* ======================================================
   GET /api/grade-page/classes
   ====================================================== */
exports.getTeacherClasses = async (req, res) => {
  const teacherId = req.user.id;

  try {
    await syncGradingData(teacherId);

    const { rows } = await pool.query(
      `
      SELECT 
        id,
        subject,
        class_name AS "className"
      FROM grading_classes
      WHERE teacher_id = $1
      ORDER BY subject, class_name
      `,
      [teacherId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load classes" });
  }
};



// exports.getSemesters = async (req, res) => {
//   try {
//     const result = await pool.query(
//       `SELECT id, name FROM semesters ORDER BY created_at ASC`
//     );

//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch semesters" });
//   }
// };


exports.getSemesters = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, is_active FROM semesters ORDER BY created_at ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch semesters" });
  }
};






exports.createSemester = async (req, res) => {
  const { name } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO semesters (name)
       VALUES ($1)
       RETURNING *`,
      [name]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create semester" });
  }
};


exports.getClassGrades = async (req, res) => {
  const { classId } = req.params;
  const { semesterId } = req.query;
  const teacherId = req.user.id;

  try {
    const check = await pool.query(
      `SELECT 1 FROM grading_classes
       WHERE id = $1 AND teacher_id = $2`,
      [classId, teacherId]
    );

    if (check.rowCount === 0) {
      return res.status(403).json({ error: "Access denied" });
    }

    const studentsRes = await pool.query(
      `SELECT id, name FROM grading_students WHERE class_id = $1`,
      [classId]
    );

    const students = studentsRes.rows.map(s => ({
      id: s.id,
      name: s.name,
      midterm: "",
      project: "",
      classwork: "",
      homework: "",
      finalExam: ""
    }));

    const gradesRes = await pool.query(
      `SELECT student_id, component, score
       FROM grading_grades
       WHERE class_id = $1 AND semester_id = $2`,
      [classId, semesterId]
    );

    gradesRes.rows.forEach(g => {
      const student = students.find(s => s.id === g.student_id);
      if (student) student[g.component] = Number(g.score);
    });

    res.json({ students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load grades" });
  }
};



exports.saveGrades = async (req, res) => {
  const { classId, students, semesterId } = req.body;
  const teacherId = req.user.id;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const check = await client.query(
      `SELECT 1 FROM grading_classes
       WHERE id = $1 AND teacher_id = $2`,
      [classId, teacherId]
    );

    if (check.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(403).json({ error: "Access denied" });
    }

    for (const student of students) {
      for (const component of ["midterm", "project", "classwork", "homework", "finalExam"]) {

        await client.query(
          `INSERT INTO grading_grades (
            student_id,
            class_id,
            component,
            score,
            semester_id
          )
          VALUES ($1,$2,$3,$4,$5)
          ON CONFLICT (student_id, class_id, component, semester_id)
          DO UPDATE SET
            score = EXCLUDED.score,
            updated_at = NOW()`,
          [
            student.id,
            classId,
            component,
            student[component] || 0,
            semesterId
          ]
        );
      }
    }

    await client.query("COMMIT");

    res.json({ message: "Grades saved successfully" });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Failed to save grades" });
  } finally {
    client.release();
  }
};









// exports.getStudentHomeroomReport = async (req, res) => {
//   const { classId, studentId } = req.params; // classId is the Homeroom Class ID
//   const teacherId = req.user.id;

//   try {
//     // 1. Verify this teacher actually owns this homeroom class
//     const classCheck = await pool.query(
//       `SELECT name FROM classes WHERE id = $1 AND teacher_id = $2`,
//       [classId, teacherId]
//     );

//     if (classCheck.rowCount === 0) {
//       return res.status(403).json({ error: "Access denied or class not found" });
//     }

//     const className = classCheck.rows[0].name;

//     // 2. Fetch all grades for this student across all subjects for this class name
//     // We join grading_classes with grading_grades to get scores and subject names in one go
//     const reportData = await pool.query(
//       `SELECT 
//         gc.subject, 
//         gg.component, 
//         gg.score
//        FROM grading_classes gc
//        JOIN grading_grades gg ON gc.id = gg.class_id
//        JOIN grading_students gs ON gs.id = gg.student_id
//        WHERE gc.class_name = $1 
//        AND gs.student_id = $2`, 
//        [className, studentId]
//     );

//     // 3. Group the flat rows into a Subject-based object
//     const subjectMap = {};

//     reportData.rows.forEach(row => {
//       if (!subjectMap[row.subject]) {
//         subjectMap[row.subject] = {
//           subject: row.subject,
//           midterm: 0, project: 0, classwork: 0, homework: 0, finalExam: 0
//         };
//       }
//       if (row.component in subjectMap[row.subject]) {
//         subjectMap[row.subject][row.component] = Number(row.score) || 0;
//       }
//     });

//     // 4. Calculate totals and averages for each subject
//     const subjects = Object.values(subjectMap).map(s => {
//       const total = s.midterm + s.project + s.classwork + s.homework + s.finalExam;
//       const average = total / 5;
//       return {
//         ...s,
//         total,
//         average: average.toFixed(1),
//         letterGrade: getLetterGrade(average)
//       };
//     });

//     res.json({ subjects });
//   } catch (err) {
//     console.error("Error fetching homeroom report:", err);
//     res.status(500).json({ error: "Failed to load report" });
//   }
// };



// // Helper function (same as frontend)
// function getLetterGrade(avg) {
//   if (avg >= 90) return "A";
//   if (avg >= 85) return "A-";
//   if (avg >= 80) return "B+";
//   if (avg >= 75) return "B";
//   if (avg >= 70) return "B-";
//   if (avg >= 65) return "C+";
//   if (avg >= 60) return "C";
//   if (avg >= 55) return "C-";
//   if (avg >= 50) return "D";
//   return "F";
// }

exports.getStudentHomeroomReport = async (req, res) => {
  const { classId, studentId } = req.params;
  const { semesterId } = req.query; // ✅ IMPORTANT
  const teacherId = req.user.id;

  try {
    // 1. Verify teacher owns class
    const classCheck = await pool.query(
      `SELECT name FROM classes WHERE id = $1 AND teacher_id = $2`,
      [classId, teacherId]
    );

    if (classCheck.rowCount === 0) {
      return res.status(403).json({ error: "Access denied or class not found" });
    }

    const className = classCheck.rows[0].name;

    // 2. Fetch grades WITH semester filter
    const reportData = await pool.query(
      `
      SELECT 
        gc.subject, 
        gg.component, 
        gg.score
      FROM grading_classes gc
      JOIN grading_grades gg ON gc.id = gg.class_id
      JOIN grading_students gs ON gs.id = gg.student_id
      WHERE gc.class_name = $1 
        AND gs.student_id = $2
        AND gg.semester_id = $3   -- ✅ FIXED
      `,
      [className, studentId, semesterId] // ✅ must match $1 $2 $3
    );

    // 3. Group data
    const subjectMap = {};

    reportData.rows.forEach(row => {
      if (!subjectMap[row.subject]) {
        subjectMap[row.subject] = {
          subject: row.subject,
          midterm: 0,
          project: 0,
          classwork: 0,
          homework: 0,
          finalExam: 0
        };
      }

      subjectMap[row.subject][row.component] = Number(row.score) || 0;
    });

    // 4. Calculate
    const subjects = Object.values(subjectMap).map(s => {
      const total =
        s.midterm +
        s.project +
        s.classwork +
        s.homework +
        s.finalExam;

      const average = total / 5;

      return {
        ...s,
        total,
        average: average.toFixed(1),
        letterGrade: getLetterGrade(average)
      };
    });

    res.json({ subjects });

  } catch (err) {
    console.error("Error fetching homeroom report:", err);
    res.status(500).json({ error: "Failed to load report" });
  }
};



exports.deleteSemester = async (req, res) => {
  const { id } = req.params;

  try {
    // Optional safety: check if semester has grades
    const check = await pool.query(
      `SELECT 1 FROM grading_grades WHERE semester_id = $1 LIMIT 1`,
      [id]
    );

    if (check.rowCount > 0) {
      return res.status(400).json({
        error: "Cannot delete semester with existing grades"
      });
    }

    await pool.query(
      `DELETE FROM semesters WHERE id = $1`,
      [id]
    );

    res.json({ message: "Semester deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete semester" });
  }
};

// ✅ PUT THIS AT THE TOP OF gradePageController.js

function getLetterGrade(avg) {
  if (avg >= 90) return "A";
  if (avg >= 85) return "A-";
  if (avg >= 80) return "B+";
  if (avg >= 75) return "B";
  if (avg >= 70) return "B-";
  if (avg >= 65) return "C+";
  if (avg >= 60) return "C";
  if (avg >= 55) return "C-";
  if (avg >= 50) return "D";
  return "F";
}








/* ======================================================
   GET /api/grade-page/class/:classId/students
   ====================================================== */
// exports.getClassGrades = async (req, res) => {
//   const { classId } = req.params;
//   const teacherId = req.user.id;

//   try {
//     /* Verify ownership */
//     const check = await pool.query(
//       `SELECT 1 FROM grading_classes
//        WHERE id = $1 AND teacher_id = $2`,
//       [classId, teacherId]
//     );

//     if (check.rowCount === 0) {
//       return res.status(403).json({ error: "Access denied" });
//     }

//     /* Fetch students */
//     const studentsRes = await pool.query(
//       `
//       SELECT id, name
//       FROM grading_students
//       WHERE class_id = $1
//       ORDER BY name
//       `,
//       [classId]
//     );

//     const students = studentsRes.rows.map((s) => ({
//       id: s.id,
//       name: s.name,
//       midterm: "",
//       project: "",
//       classwork: "",
//       homework:  "",
//       finalExam:  "",
//     }));

//     /* Fetch grades */
//     const gradesRes = await pool.query(
//       `
//       SELECT student_id, component, score
//       FROM grading_grades
//       WHERE class_id = $1
//       `,
//       [classId]
//     );

//     gradesRes.rows.forEach((g) => {
//       const student = students.find((s) => s.id === g.student_id);
//       if (student && COMPONENTS.includes(g.component)) {
//         student[g.component] = Number(g.score) || 0;
//       }
//     });

//     res.json({ students });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to load grades" });
//   }
// };


/* ======================================================
   GET /api/grade-page/class/:classId/students
   Now supports ?semester=...
   ====================================================== */
// exports.getClassGrades = async (req, res) => {
//   const { classId } = req.params;
//   const { semester = 'Default Semester' } = req.query;   // ← New
//   const teacherId = req.user.id;

//   try {
//     const check = await pool.query(
//       `SELECT 1 FROM grading_classes WHERE id = $1 AND teacher_id = $2`,
//       [classId, teacherId]
//     );

//     if (check.rowCount === 0) {
//       return res.status(403).json({ error: "Access denied" });
//     }

//     const studentsRes = await pool.query(
//       `SELECT id, name FROM grading_students WHERE class_id = $1 ORDER BY name`,
//       [classId]
//     );

//     const students = studentsRes.rows.map(s => ({
//       id: s.id,
//       name: s.name,
//       midterm: "", project: "", classwork: "", homework: "", finalExam: ""
//     }));

//     // Fetch grades for specific semester
//     const gradesRes = await pool.query(
//       `SELECT student_id, component, score 
//        FROM grading_grades 
//        WHERE class_id = $1 AND semester = $2`,
//       [classId, semester]
//     );

//     gradesRes.rows.forEach(g => {
//       const student = students.find(s => s.id === g.student_id);
//       if (student && COMPONENTS.includes(g.component)) {
//         student[g.component] = Number(g.score) || 0;
//       }
//     });

//     res.json({ 
//       students,
//       semester 
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to load grades" });
//   }
// };
/* ======================================================
   POST /api/grade-page/save
   ====================================================== */
// exports.saveGrades = async (req, res) => {
//   const { classId, students } = req.body;
//   const teacherId = req.user.id;

//   if (!classId || !Array.isArray(students)) {
//     return res.status(400).json({ error: "Invalid payload" });
//   }

//   const client = await pool.connect();

//   try {
//     await client.query("BEGIN");

//     /* Verify ownership */
//     const check = await client.query(
//       `SELECT 1 FROM grading_classes
//        WHERE id = $1 AND teacher_id = $2`,
//       [classId, teacherId]
//     );

//     if (check.rowCount === 0) {
//       await client.query("ROLLBACK");
//       return res.status(403).json({ error: "Access denied" });
//     }

//     /* Save grades */
//     for (const student of students) {
//       for (const component of COMPONENTS) {
//         const score =
//           student[component] !== undefined
//             ? Number(student[component])
//             : null;

//         await client.query(
//           `
//           INSERT INTO grading_grades (
//             student_id,
//             class_id,
//             component,
//             score
//           )
//           VALUES ($1, $2, $3, $4)
//           ON CONFLICT (student_id, class_id, component)
//           DO UPDATE SET
//             score = EXCLUDED.score,
//             updated_at = NOW()
//           `,
//           [student.id, classId, component, score]
//         );
//       }
//     }

//     await client.query("COMMIT");
//     res.json({ message: "Grades saved successfully" });
//   } catch (err) {
//     await client.query("ROLLBACK");
//     console.error("❌ Save grades error:", err);
//     res.status(500).json({ error: "Failed to save grades" });
//   } finally {
//     client.release();
//   }



//   await sendNotification({
//   title: "New Grade Posted",
//   message: `${subject} - ${score}/${max_points} (${letterGrade})`,
//   type: 'grade',
//   target_user_id: parentId,
//   created_by: teacherId,
//   priority: 'normal',
//   metadata: { subject, gradeItemId, studentId }
// });
// };

// exports.saveGrades = async (req, res) => {
//   const { classId, students, semester = 'Default Semester' } = req.body;   // ← New
//   const teacherId = req.user.id;

//   if (!classId || !Array.isArray(students)) {
//     return res.status(400).json({ error: "Invalid payload" });
//   }

//   const client = await pool.connect();
//   try {
//     await client.query("BEGIN");

//     const check = await pool.query(
//       `SELECT 1 FROM grading_classes WHERE id = $1 AND teacher_id = $2`,
//       [classId, teacherId]
//     );

//     if (check.rowCount === 0) {
//       await client.query("ROLLBACK");
//       return res.status(403).json({ error: "Access denied" });
//     }

//     for (const student of students) {
//       for (const component of COMPONENTS) {
//         const score = student[component] !== undefined ? Number(student[component]) : null;

//         await client.query(
//           `
//           INSERT INTO grading_grades (student_id, class_id, component, score, semester)
//           VALUES ($1, $2, $3, $4, $5)
//           ON CONFLICT (student_id, class_id, component, semester)
//           DO UPDATE SET 
//             score = EXCLUDED.score,
//             updated_at = NOW()
//           `,
//           [student.id, classId, component, score, semester]
//         );
//       }
//     }

//     await client.query("COMMIT");
//     res.json({ message: "Grades saved successfully", semester });
//   } catch (err) {
//     await client.query("ROLLBACK");
//     console.error(err);
//     res.status(500).json({ error: "Failed to save grades" });
//   } finally {
//     client.release();
//   }
// };


