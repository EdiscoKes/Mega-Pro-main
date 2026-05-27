// // controllers/teacherController.js
// const pool = require("../config/db");

// // Get all teachers with their assigned classes and subjects
// exports.getAllTeachersWithDetails = async (req, res) => {
//   try {
//     const teachersQuery = `
//       SELECT 
//         u.id, u.first_name, u.last_name, u.email, u.phone, u.profile_picture_url,
//         u.qualifications
//       FROM users u
//       WHERE u.role = 'teacher'
//       ORDER BY u.first_name ASC
//     `;

//     const teachersResult = await pool.query(teachersQuery);

//     const teachers = teachersResult.rows;

//     // Fetch homeroom classes and subject assignments for each teacher
//     for (let teacher of teachers) {
//       // Homeroom classes (where teacher_id in classes table)
//       const classesResult = await pool.query(
//         `SELECT id, name, class_code, grade_level 
//          FROM classes 
//          WHERE teacher_id = $1`,
//         [teacher.id]
//       );
//       teacher.homeroom_classes = classesResult.rows;

//       // Subjects taught across classes
//       const subjectsResult = await pool.query(
//         `SELECT DISTINCT
//            s.id AS subject_id,
//            s.name AS subject_name,
//            s.code AS subject_code,
//            c.id AS class_id,
//            c.name AS class_name,
//            c.class_code AS class_code
//          FROM class_subject_teachers cst

//          JOIN subjects s ON cst.subject_id = s.id
//          JOIN classes c ON cst.class_id = c.id
//          WHERE cst.teacher_id = $1
//          ORDER BY s.name, c.name`,
//         [teacher.id]
//       );
//       teacher.subjects_taught = subjectsResult.rows;
//     }

//     res.json(teachers);
//   } catch (error) {
//     console.error("Error fetching teachers with details:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // Delete teacher (Admin only)
// exports.deleteTeacher = async (req, res) => {
//   const { id } = req.params;

//   try {
//     // Optional: Check if teacher has assignments (you can prevent or allow cascade)
//     const result = await pool.query(
//       "DELETE FROM users WHERE id = $1 AND role = 'teacher' RETURNING id, first_name, last_name",
//       [id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Teacher not found" });
//     }

//     res.json({ message: "Teacher deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting teacher:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // Get current teacher's own details with classes and subjects (for dashboard)
// exports.getMyTeacherDetails = async (req, res) => {
//   try {
//     const teacherId = req.user.id; // from protect middleware

//     // First verify the user is a teacher
//     const userResult = await pool.query(
//       `SELECT id, first_name, last_name, email, phone, profile_picture_url, qualifications
//        FROM users 
//        WHERE id = $1 AND role = 'teacher'`,
//       [teacherId]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(404).json({ message: "Teacher not found" });
//     }

//     const teacher = userResult.rows[0];

//     // Homeroom classes
//     const classesResult = await pool.query(
//       `SELECT id, name, class_code, grade_level 
//        FROM classes 
//        WHERE teacher_id = $1`,
//       [teacherId]
//     );
//     teacher.homeroom_classes = classesResult.rows;

//     // Subjects taught across classes
//     const subjectsResult = await pool.query(
//       `SELECT DISTINCT
//          s.id AS subject_id,
//          s.name AS subject_name,
//          s.code AS subject_code,
//          c.id AS class_id,
//          c.name AS class_name,
//          c.class_code AS class_code
//        FROM class_subject_teachers cst
//        JOIN subjects s ON cst.subject_id = s.id
//        JOIN classes c ON cst.class_id = c.id
//        WHERE cst.teacher_id = $1
//        ORDER BY s.name, c.name`,
//       [teacherId]
//     );
//     teacher.subjects_taught = subjectsResult.rows;

//     res.json(teacher);
//   } catch (error) {
//     console.error("Error fetching my teacher details:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };




// controllers/teacherController.js
const pool = require("../config/db");

// Get all teachers with their assigned classes and subjects
exports.getAllTeachersWithDetails = async (req, res) => {
  try {
    const teachersQuery = `
      SELECT 
        u.id, u.first_name, u.last_name, u.email, u.phone, u.profile_picture_url,
        u.qualifications
      FROM users u
      WHERE u.role = 'teacher'
      ORDER BY u.first_name ASC
    `;

    const teachersResult = await pool.query(teachersQuery);
    const teachers = teachersResult.rows;

    for (let teacher of teachers) {
      const classesResult = await pool.query(
        `SELECT id, name, class_code, grade_level 
         FROM classes 
         WHERE teacher_id = $1`,
        [teacher.id]
      );
      teacher.homeroom_classes = classesResult.rows;

      const subjectsResult = await pool.query(
        `SELECT DISTINCT
           s.id AS subject_id,
           s.name AS subject_name,
           s.code AS subject_code,
           c.id AS class_id,
           c.name AS class_name,
           c.class_code AS class_code
         FROM class_subject_teachers cst
         JOIN subjects s ON cst.subject_id = s.id
         JOIN classes c ON cst.class_id = c.id
         WHERE cst.teacher_id = $1
         ORDER BY s.name, c.name`,
        [teacher.id]
      );
      teacher.subjects_taught = subjectsResult.rows;
    }

    res.json(teachers);
  } catch (error) {
    console.error("Error fetching teachers with details:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Update teacher information (Admin only)
exports.updateTeacher = async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, email, phone, qualifications } = req.body;

  // Basic validation
  if (!first_name?.trim() || !last_name?.trim() || !email?.trim()) {
    return res.status(400).json({ message: "First name, last name, and email are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  try {
    // Check teacher exists
    const existing = await pool.query(
      "SELECT id FROM users WHERE id = $1 AND role = 'teacher'",
      [id]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // Check email uniqueness (exclude current teacher)
    const emailCheck = await pool.query(
      "SELECT id FROM users WHERE email = $1 AND id != $2",
      [email.trim().toLowerCase(), id]
    );
    if (emailCheck.rows.length > 0) {
      return res.status(409).json({ message: "Email is already in use by another account" });
    }

    const result = await pool.query(
      `UPDATE users
       SET first_name    = $1,
           last_name     = $2,
           email         = $3,
           phone         = $4,
           qualifications = $5
       WHERE id = $6 AND role = 'teacher'
       RETURNING id, first_name, last_name, email, phone, qualifications, profile_picture_url`,
      [
        first_name.trim(),
        last_name.trim(),
        email.trim().toLowerCase(),
        phone?.trim() || null,
        qualifications?.trim() || null,
        id,
      ]
    );

    res.json({
      message: "Teacher updated successfully",
      teacher: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating teacher:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Delete teacher (Admin only)
exports.deleteTeacher = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 AND role = 'teacher' RETURNING id, first_name, last_name",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    console.error("Error deleting teacher:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Get current teacher's own details (for dashboard)
exports.getMyTeacherDetails = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const userResult = await pool.query(
      `SELECT id, first_name, last_name, email, phone, profile_picture_url, qualifications
       FROM users 
       WHERE id = $1 AND role = 'teacher'`,
      [teacherId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    const teacher = userResult.rows[0];

    const classesResult = await pool.query(
      `SELECT id, name, class_code, grade_level 
       FROM classes 
       WHERE teacher_id = $1`,
      [teacherId]
    );
    teacher.homeroom_classes = classesResult.rows;

    const subjectsResult = await pool.query(
      `SELECT DISTINCT
         s.id AS subject_id,
         s.name AS subject_name,
         s.code AS subject_code,
         c.id AS class_id,
         c.name AS class_name,
         c.class_code AS class_code
       FROM class_subject_teachers cst
       JOIN subjects s ON cst.subject_id = s.id
       JOIN classes c ON cst.class_id = c.id
       WHERE cst.teacher_id = $1
       ORDER BY s.name, c.name`,
      [teacherId]
    );
    teacher.subjects_taught = subjectsResult.rows;

    res.json(teacher);
  } catch (error) {
    console.error("Error fetching my teacher details:", error);
    res.status(500).json({ message: "Server error" });
  }
};