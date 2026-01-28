


import pool from "../config/db.js";


export const addStudentToClass = async (req, res) => {
  const client = await pool.connect();
  const { class_id, student_id } = req.body;

  try {
    await client.query("BEGIN");

    // 1️⃣ Check student exists
    const studentCheck = await client.query(
      "SELECT id FROM students WHERE id = $1",
      [student_id]
    );

    if (studentCheck.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Student not found" });
    }

    // 2️⃣ Check class exists
    const classCheck = await client.query(
      "SELECT id, name FROM classes WHERE id = $1",
      [class_id]
    );

    if (classCheck.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Class not found" });
    }

    // 3️⃣ Check if student is already in any active class
    const activeClass = await client.query(
      `
      SELECT cr.*
      FROM class_roster cr
      WHERE cr.student_id = $1
      AND cr.left_date IS NULL
      `,
      [student_id]
    );

    if (activeClass.rows.length > 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        message: "Student is already assigned to another class",
      });
    }

    // 4️⃣ Enroll student into the new class
    const enrollment = await client.query(
      `
      INSERT INTO class_roster (student_id, class_id)
      VALUES ($1, $2)
      RETURNING *
      `,
      [student_id, class_id]
    );

    await client.query("COMMIT");

    res.status(201).json({
      message: "Student added to class successfully",
      enrollment: enrollment.rows[0],
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Error adding student to class:", error);
    res.status(500).json({ message: "Server error" });
  } finally {
    client.release();
  }
};

/* ======================================================
   GET ALL STUDENTS IN A CLASS (ACTIVE ONLY)
====================================================== */

/* ======================================================
   REMOVE STUDENT FROM CLASS
   - Marks left_date instead of deleting history
====================================================== */
// export const removeStudentFromClass = async (req, res) => {
//   const { class_id, student_id } = req.params;

//   try {
//     const result = await pool.query(
//       `
//       UPDATE class_roster
//       SET left_date = CURRENT_DATE
//       WHERE class_id = $1
//         AND student_id = $2
//         AND left_date IS NULL
//       RETURNING *
//       `,
//       [class_id, student_id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({
//         message: "Active enrollment not found for this student in this class",
//       });
//     }

//     res.status(200).json({
//       message: "Student removed from class successfully",
//     });
//   } catch (error) {
//     console.error("Error removing student from class:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


export const removeStudentFromClass = async (req, res) => {
  const { class_id, student_id } = req.params;

  try {
    const result = await pool.query(
      `
      UPDATE class_roster
      SET left_date = CURRENT_DATE
      WHERE class_id = $1
        AND student_id = $2
        AND left_date IS NULL
      RETURNING *
      `,
      [class_id, student_id]
    );

    // Even if no rows were updated (already removed), treat as success
    if (result.rows.length === 0) {
      // Check if the record exists at all (optional, for better message)
      const check = await pool.query(
        `SELECT 1 FROM class_roster WHERE class_id = $1 AND student_id = $2`,
        [class_id, student_id]
      );

      if (check.rows.length === 0) {
        return res.status(404).json({
          message: "Student was never enrolled in this class",
        });
      }

      // Otherwise: already removed → success
      return res.status(200).json({
        message: "Student is already removed from this class",
      });
    }

    // Successfully removed now
    res.status(200).json({
      message: "Student removed from class successfully",
    });
  } catch (error) {
    console.error("Error removing student from class:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// export const getClassStudents = async (req, res) => {
//   const { class_id } = req.params;

//   if (!class_id) {
//     return res.status(400).json({ message: "class_id is required" });
//   }

//   try {
//     const result = await pool.query(
//       `SELECT s.*
//        FROM class_roster cr
//        JOIN students s ON cr.student_id = s.id
//        WHERE cr.class_id = $1`,
//       [class_id]
//     );

//     res.json(result.rows);
//   } catch (error) {
//     console.error("Error fetching class students:", error);
//     res.status(500).json({ message: "Failed to fetch class students" });
//   }
// };



export const getClassStudents = async (req, res) => {
  const { class_id } = req.params;

  if (!class_id) {
    return res.status(400).json({ message: "class_id is required" });
  }

  try {
    const result = await pool.query(
      `
      SELECT 
        s.id,
        s.first_name,
        s.last_name,
        s.admission_no
      FROM class_roster cr
      JOIN students s ON cr.student_id = s.id
      WHERE cr.class_id = $1
        AND cr.left_date IS NULL
      ORDER BY s.first_name, s.last_name
      `,
      [class_id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching class students:", error);
    res.status(500).json({ message: "Failed to fetch class students" });
  }
};