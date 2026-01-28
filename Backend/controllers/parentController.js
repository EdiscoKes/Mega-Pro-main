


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