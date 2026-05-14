


// controllers/parentController.js
const pool = require("../config/db");

exports.getAllParentsWithWards = async (req, res) => {
  try {
    // 1️⃣ Get all parents
    const parentsQuery = `
      SELECT 
        id, first_name, last_name, email, phone, profile_picture_url
      FROM users 
      WHERE role = 'parent'
      ORDER BY first_name ASC
    `;

    const parentsResult = await pool.query(parentsQuery);
    const parents = parentsResult.rows;

    // 2️⃣ Attach ONLY ACTIVE class per ward
    for (const parent of parents) {
      const wardsResult = await pool.query(
        `
        SELECT 
          s.id,
          s.first_name,
          s.last_name,
          s.admission_no,
          c.name AS class_name,
          c.class_code
        FROM students s
        JOIN class_roster cr
          ON cr.student_id = s.id
         AND cr.left_date IS NULL
        JOIN classes c
          ON c.id = cr.class_id
        WHERE s.parent_id = $1
        ORDER BY s.first_name
        `,
        [parent.id]
      );

      parent.wards = wardsResult.rows || [];
    }

    res.json(parents);
  } catch (error) {
    console.error("Error fetching parents with wards:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// GET /parent/my-wards (protected for parent role)
exports.getMyWards = async (req, res) => {
  const parentId = req.user.id;
  try {
    const result = await pool.query(`
      SELECT 
        s.id,
        s.first_name,
        s.last_name,
        s.admission_no AS code,  -- use this as the "student code"
        c.name AS class_name
      FROM students s
      LEFT JOIN class_roster cr ON s.id = cr.student_id AND cr.left_date IS NULL
      LEFT JOIN classes c ON cr.class_id = c.id
      WHERE s.parent_id = $1
      ORDER BY s.first_name
    `, [parentId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load children' });
  }
};





// controllers/studentController.js or parentController.js
exports.getStudentProfileForParent = async (req, res) => {
  const { studentId } = req.params;
  const parentId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT 
         id, first_name, last_name, admission_no, 
         dob, gender, parent_id,
         (SELECT name FROM classes c 
          JOIN class_roster cr ON c.id = cr.class_id 
          WHERE cr.student_id = s.id AND cr.left_date IS NULL
          LIMIT 1) AS class_name
       FROM students s
       WHERE s.id = $1 AND s.parent_id = $2`,
      [studentId, parentId]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ 
        message: "Student not found or you do not have permission to view this child" 
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};




// exports.getWardAcademicReport = async (req, res) => {
//   const { studentId } = req.params;
//   const parentId = req.user.id;

//   try {
//     // 1. Verify ownership + get class_id
//     const ownership = await pool.query(
//       `SELECT 
//          s.class_id,
//          CONCAT(s.first_name, ' ', s.last_name) AS student_name
//        FROM students s
//        WHERE s.id = $1 AND s.parent_id = $2`,
//       [studentId, parentId]
      
//     );

//     if (ownership.rows.length === 0) {
//       return res.status(403).json({ message: "Not your child or student not found" });
//     }

//     const { class_id } = ownership.rows[0];

//     // 2. Reuse your existing homeroom report logic
//     // (adapt getStudentHomeroomReport logic here – simplified version)

//     const reportData = await pool.query(
//       `SELECT 
//          gc.subject, 
//          gg.component, 
//          gg.score
//        FROM grading_classes gc
//        JOIN grading_grades gg ON gc.id = gg.class_id
//        JOIN grading_students gs ON gs.id = gg.student_id
//        WHERE gc.class_id = $1 
//          AND gs.student_id = $2`,
//       [class_id, studentId]
//     );

//     // 3. Group into subjects (same as your teacher function)
//     const subjectMap = {};

//     reportData.rows.forEach(row => {
//       if (!subjectMap[row.subject]) {
//         subjectMap[row.subject] = {
//           subject: row.subject,
//           midterm: 0, project: 0, classwork: 0, homework: 0, finalExam: 0
//         };
//       }
//       if (['midterm','project','classwork','homework','finalExam'].includes(row.component)) {
//         subjectMap[row.subject][row.component] = Number(row.score) || 0;
//       }
//     });

//     const subjects = Object.values(subjectMap).map(s => {
//       const total = s.midterm + s.project + s.classwork + s.homework + s.finalExam;
//       const average = total / 5;
//       return {
//         ...s,
//         total,
//         average: average.toFixed(1),
//         letterGrade: getLetterGrade(average)  // copy your helper function here
//       };
//     });

//     res.json({ subjects });
//   } catch (err) {
//     console.error("Parent report error:", err);
//     res.status(500).json({ message: "Failed to load report" });
//   }
// };




exports.getWardAcademicReport = async (req, res) => {

  const { studentId } = req.params;

  const { semesterId } = req.query;

  const parentId = req.user.id;

  try {

    // ✅ Semester required
    if (!semesterId) {
      return res.status(400).json({
        message: "semesterId is required"
      });
    }

    /* =========================================
       VERIFY PARENT OWNS CHILD
    ========================================= */

    const ownership = await pool.query(
      `
      SELECT
        s.id,

        CONCAT(
          s.first_name,
          ' ',
          s.last_name
        ) AS student_name,

        cr.class_id,

        c.name AS class_name

      FROM students s

      LEFT JOIN class_roster cr
        ON cr.student_id = s.id
       AND cr.left_date IS NULL

      LEFT JOIN classes c
        ON c.id = cr.class_id

      WHERE
        s.id = $1
        AND s.parent_id = $2

      LIMIT 1
      `,
      [studentId, parentId]
    );

    if (ownership.rows.length === 0) {

      return res.status(403).json({
        message:
          "Student not found or not your child"
      });
    }

    const studentData =
      ownership.rows[0];

    const classId =
      studentData.class_id;

    /* =========================================
       FETCH SEMESTER-SPECIFIC REPORT
    ========================================= */

    const reportData = await pool.query(
      `
      SELECT

        gc.subject,

        gg.component,

        gg.score,

        gg.semester_id

      FROM grading_classes gc

      JOIN grading_grades gg
        ON gc.id = gg.class_id

      JOIN grading_students gs
        ON gs.id = gg.student_id

      WHERE
        gs.student_id = $1
        AND gg.semester_id = $2
        AND gc.class_id = $3

      ORDER BY gc.subject ASC
      `,
      [
        studentId,
        semesterId,
        classId
      ]
    );

    /* =========================================
       GROUP SUBJECTS
    ========================================= */

    const subjectMap = {};

    reportData.rows.forEach((row) => {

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

      if (
        [
          "midterm",
          "project",
          "classwork",
          "homework",
          "finalExam"
        ].includes(row.component)
      ) {

        subjectMap[row.subject][
          row.component
        ] = Number(row.score) || 0;
      }
    });

    /* =========================================
       CALCULATE TOTALS
    ========================================= */

    const subjects =
      Object.values(subjectMap).map((s) => {

        const total =
          s.midterm +
          s.project +
          s.classwork +
          s.homework +
          s.finalExam;

        const average =
          total / 5;

        return {

          ...s,

          total,

          average:
            average.toFixed(1),

          letterGrade:
            getLetterGrade(average)
        };
      });

    /* =========================================
       RESPONSE
    ========================================= */

    res.json({

      student_name:
        studentData.student_name,

      class_name:
        studentData.class_name,

      semester_id:
        semesterId,

      subjects

    });

  } catch (err) {

    console.error(
      "Parent report error:",
      err
    );

    res.status(500).json({
      message:
        "Failed to load report"
    });
  }
};




// // Reuse your getLetterGrade function (copy it here or import)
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



exports.getParentProfile = async (req, res) => {
  const parentId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT id, first_name, last_name, email, phone, profile_picture_url
       FROM users 
       WHERE id = $1 AND role = 'parent'`,
      [parentId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
