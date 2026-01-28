

// import pool from "../config/db.js";

// // ---------------------------------------------------------
// // Assign a teacher to a class
// // ---------------------------------------------------------
// export const assignTeacherToClass = async (req, res) => {
//   const { class_id, teacher_id } = req.body;

//   if (!class_id || !teacher_id) {
//     return res.status(400).json({ message: "Class ID and Teacher ID are required" });
//   }

//   try {
//     const classResult = await pool.query("SELECT * FROM classes WHERE id = $1", [class_id]);

//     if (classResult.rows.length === 0) {
//       return res.status(404).json({ message: "Class not found" });
//     }

//     const teacherResult = await pool.query(
//       "SELECT * FROM users WHERE id = $1 AND role = $2",
//       [teacher_id, "teacher"]
//     );

//     if (teacherResult.rows.length === 0) {
//       return res.status(400).json({ message: "Selected user is not a teacher or does not exist" });
//     }

//     const updatedClass = await pool.query(
//       "UPDATE classes SET teacher_id = $1 WHERE id = $2 RETURNING *",
//       [teacher_id, class_id]
//     );

//     res.status(200).json({
//       message: "Teacher successfully assigned to class",
//       class: updatedClass.rows[0],
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error assigning teacher to class", error });
//   }
// };

// // ---------------------------------------------------------
// export const getAllClasses = async (req, res) => {
//   try {
//     const result = await pool.query("SELECT id, name FROM classes ORDER BY name ASC");
//     res.json(result.rows);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // ---------------------------------------------------------
// export const getAllTeachers = async (req, res) => {
//   try {
//     const result = await pool.query(
//       `SELECT id, first_name, last_name, email, profile_picture_url 
//        FROM users 
//        WHERE role = 'teacher'
//        ORDER BY first_name ASC`
//     );

//     res.status(200).json({
//       message: "Teachers fetched successfully",
//       teachers: result.rows,
//     });
//   } catch (error) {
//     console.error("Error fetching teachers:", error);
//     res.status(500).json({ message: "Server error fetching teachers" });
//   }
// };

// // ---------------------------------------------------------
// export const createClass = async (req, res) => {
//   const { name, class_code, grade_level, description } = req.body;
//   const created_by = req.user.id;

//   try {
//     const checkCode = await pool.query(
//       "SELECT * FROM classes WHERE LOWER(class_code) = LOWER($1)",
//       [class_code]
//     );

//     if (checkCode.rows.length > 0) {
//       return res.status(400).json({ message: "Class code already exists" });
//     }

//     const result = await pool.query(
//       `INSERT INTO classes (name, class_code, grade_level, description, created_by)
//        VALUES ($1, $2, $3, $4, $5)
//        RETURNING *`,
//       [name, class_code, grade_level, description, created_by]
//     );

//     res.status(201).json({
//       message: "Class created successfully",
//       class: result.rows[0],
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error creating class" });
//   }
// };

// // ---------------------------------------------------------
// export const getClassById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query("SELECT * FROM classes WHERE id = $1", [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Class not found" });
//     }

//     res.json(result.rows[0]);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching class" });
//   }
// };

// // ---------------------------------------------------------
// export const updateClass = async (req, res) => {
//   const { id } = req.params;
//   const { name, grade_level, description } = req.body;

//   try {
//     const result = await pool.query("SELECT * FROM classes WHERE id = $1", [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Class not found" });
//     }

//     const updated = await pool.query(
//       `UPDATE classes
//        SET name = $1, grade_level = $2, description = $3, updated_at = now()
//        WHERE id = $4
//        RETURNING *`,
//       [name, grade_level, description, id]
//     );

//     res.json({
//       message: "Class updated successfully",
//       class: updated.rows[0],
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error updating class" });
//   }
// };

// // ---------------------------------------------------------
// export const deleteClass = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query("DELETE FROM classes WHERE id = $1 RETURNING *", [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Class not found" });
//     }

//     res.json({ message: "Class deleted successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error deleting class" });
//   }
// };






// // Get all parents (users with role 'parent')
// export const getAllParents = async (req, res) => {
//   try {
//     const result = await pool.query(
//       `SELECT id, email, first_name, last_name FROM users WHERE role = 'parent' ORDER BY first_name, last_name`
//     );
//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error' });
//   }
// };





import pool from "../config/db.js";

/* ======================================================
   ASSIGN TEACHER TO CLASS
====================================================== */
export const assignTeacherToClass = async (req, res) => {
  const { class_id, teacher_id } = req.body;

  if (!class_id || !teacher_id) {
    return res.status(400).json({
      message: "Class ID and Teacher ID are required",
    });
  }

  try {
    // 1️⃣ Check class exists
    const classResult = await pool.query(
      "SELECT id FROM classes WHERE id = $1",
      [class_id]
    );

    if (classResult.rows.length === 0) {
      return res.status(404).json({ message: "Class not found" });
    }

    // 2️⃣ Check teacher exists
    const teacherResult = await pool.query(
      "SELECT id FROM users WHERE id = $1 AND role = 'teacher'",
      [teacher_id]
    );

    if (teacherResult.rows.length === 0) {
      return res.status(400).json({
        message: "Selected user is not a teacher or does not exist",
      });
    }

    // 3️⃣ Assign teacher
    const updatedClass = await pool.query(
      `
      UPDATE classes
      SET teacher_id = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
      `,
      [teacher_id, class_id]
    );

    res.status(200).json({
      message: "Teacher successfully assigned to class",
      class: updatedClass.rows[0],
    });
  } catch (error) {
    console.error("Assign teacher error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getAllClasses = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT 
        c.id,
        c.name,
        c.class_code,
        c.grade_level,
        c.description,
        c.teacher_id,
        u.first_name AS teacher_first_name,
        u.last_name  AS teacher_last_name,
        u.email      AS teacher_email
      FROM classes c
      LEFT JOIN users u ON u.id = c.teacher_id
      ORDER BY c.name ASC
      `
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Fetch classes error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/* ======================================================
   GET ALL TEACHERS
====================================================== */
export const getAllTeachers = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT id, first_name, last_name, email, profile_picture_url
      FROM users
      WHERE role = 'teacher'
      ORDER BY first_name ASC
      `
    );

    res.status(200).json({
      message: "Teachers fetched successfully",
      teachers: result.rows,
    });
  } catch (error) {
    console.error("Error fetching teachers:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================================================
   CREATE CLASS
====================================================== */
export const createClass = async (req, res) => {
  const { name, class_code, grade_level, description } = req.body;
  const created_by = req.user.id;

  try {
    const checkCode = await pool.query(
      "SELECT id FROM classes WHERE LOWER(class_code) = LOWER($1)",
      [class_code]
    );

    if (checkCode.rows.length > 0) {
      return res.status(400).json({ message: "Class code already exists" });
    }

    const result = await pool.query(
      `
      INSERT INTO classes (name, class_code, grade_level, description, created_by)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [name, class_code, grade_level, description, created_by]
    );

    res.status(201).json({
      message: "Class created successfully",
      class: result.rows[0],
    });
  } catch (error) {
    console.error("Create class error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================================================
   GET SINGLE CLASS (WITH ACTIVE STUDENT COUNT)
====================================================== */
export const getClassById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT 
        c.*,
        COUNT(cr.student_id) FILTER (WHERE cr.left_date IS NULL) AS total_students
      FROM classes c
      LEFT JOIN class_roster cr ON cr.class_id = c.id
      WHERE c.id = $1
      GROUP BY c.id
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Fetch class error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================================================
   UPDATE CLASS
====================================================== */
export const updateClass = async (req, res) => {
  const { id } = req.params;
  const { name, grade_level, description } = req.body;

  try {
    const updated = await pool.query(
      `
      UPDATE classes
      SET name = $1,
          grade_level = $2,
          description = $3,
          updated_at = NOW()
      WHERE id = $4
      RETURNING *
      `,
      [name, grade_level, description, id]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json({
      message: "Class updated successfully",
      class: updated.rows[0],
    });
  } catch (error) {
    console.error("Update class error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================================================
   DELETE CLASS
   - Also closes active class_roster records
====================================================== */
export const deleteClass = async (req, res) => {
  const client = await pool.connect();
  const { id } = req.params;

  try {
    await client.query("BEGIN");

    // Close active enrollments
    await client.query(
      `
      UPDATE class_roster
      SET left_date = CURRENT_DATE
      WHERE class_id = $1 AND left_date IS NULL
      `,
      [id]
    );

    // Delete class
    const result = await client.query(
      "DELETE FROM classes WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Class not found" });
    }

    await client.query("COMMIT");
    res.json({ message: "Class deleted successfully" });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Delete class error:", error);
    res.status(500).json({ message: "Server error" });
  } finally {
    client.release();
  }
};

/* ======================================================
   GET ALL PARENTS
====================================================== */
export const getAllParents = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT id, email, first_name, last_name
      FROM users
      WHERE role = 'parent'
      ORDER BY first_name, last_name
      `
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Fetch parents error:", err);
    res.status(500).json({ error: "Server error" });
  }
};



// controllers/classController.js
export const getTeacherClasses = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const result = await pool.query(
      'SELECT id, name, class_code FROM classes WHERE teacher_id = $1 ORDER BY name',
      [teacherId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};



 
export const getSubjectsForClass = async (req, res) => {
  const { classId } = req.params;

  try {
    const { rows } = await pool.query(
      `SELECT s.id, s.name
       FROM class_subjects cs
       JOIN subjects s ON cs.subject_id = s.id
       WHERE cs.class_id = $1
       ORDER BY s.name`,
      [classId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Error fetching subjects for class:", err);
    res.status(500).json({ message: "Failed to fetch subjects for class" });
  }
};