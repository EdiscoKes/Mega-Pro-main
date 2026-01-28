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

    // Fetch homeroom classes and subject assignments for each teacher
    for (let teacher of teachers) {
      // Homeroom classes (where teacher_id in classes table)
      const classesResult = await pool.query(
        `SELECT id, name, class_code, grade_level 
         FROM classes 
         WHERE teacher_id = $1`,
        [teacher.id]
      );
      teacher.homeroom_classes = classesResult.rows;

      // Subjects taught across classes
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


// Delete teacher (Admin only)
exports.deleteTeacher = async (req, res) => {
  const { id } = req.params;

  try {
    // Optional: Check if teacher has assignments (you can prevent or allow cascade)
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


// Get current teacher's own details with classes and subjects (for dashboard)
exports.getMyTeacherDetails = async (req, res) => {
  try {
    const teacherId = req.user.id; // from protect middleware

    // First verify the user is a teacher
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

    // Homeroom classes
    const classesResult = await pool.query(
      `SELECT id, name, class_code, grade_level 
       FROM classes 
       WHERE teacher_id = $1`,
      [teacherId]
    );
    teacher.homeroom_classes = classesResult.rows;

    // Subjects taught across classes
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