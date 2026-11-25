



import pool from "../config/db.js";

// ======================= CREATE SUBJECT =======================
export const createSubject = async (req, res) => {
  const { name, code, description } = req.body;
  try {
    const existing = await pool.query("SELECT * FROM subjects WHERE code = $1", [code]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: "Subject code already exists" });
    }
    const result = await pool.query(
      `INSERT INTO subjects (name, code, description) VALUES ($1, $2, $3) RETURNING *`,
      [name, code, description]
    );
    res.status(201).json({ message: "Subject created", subject: result.rows[0] });
  } catch (error) {
    console.error("Error creating subject:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ======================= GET ALL SUBJECTS =======================
export const getAllSubjects = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM subjects ORDER BY name ASC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching subjects:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ======================= GET SUBJECT BY ID =======================
export const getSubjectById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM subjects WHERE id = $1", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Subject not found" });
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching subject:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ======================= UPDATE SUBJECT =======================
export const updateSubject = async (req, res) => {
  const { name, code, description } = req.body;
  const { id } = req.params;
  try {
    const result = await pool.query(
      `UPDATE subjects SET name = $1, code = $2, description = $3 WHERE id = $4 RETURNING *`,
      [name, code, description, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject updated", subject: result.rows[0] });
  } catch (error) {
    console.error("Error updating subject:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ======================= DELETE SUBJECT =======================
export const deleteSubject = async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM subjects WHERE id = $1 RETURNING *", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject deleted successfully" });
  } catch (error) {
    console.error("Error deleting subject:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ======================= ASSIGNMENTS =======================
export const assignSubjectToClass = async (req, res) => {
  const { class_id, subject_id } = req.body;
  try {
    await pool.query(
      `INSERT INTO class_subjects (class_id, subject_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
      [class_id, subject_id]
    );
    res.status(201).json({ message: "Subject assigned to class" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const unassignSubjectFromClass = async (req, res) => {
  const { class_id, subject_id } = req.body;
  try {
    const result = await pool.query(
      `DELETE FROM class_subjects WHERE class_id = $1 AND subject_id = $2 RETURNING *`,
      [class_id, subject_id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: "Assignment not found" });
    res.json({ message: "Subject unassigned" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getSubjectsByClass = async (req, res) => {
  const { class_id } = req.params;
  try {
    const result = await pool.query(
      `SELECT s.* FROM subjects s JOIN class_subjects cs ON cs.subject_id = s.id WHERE cs.class_id = $1 ORDER BY s.name`,
      [class_id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const assignTeacherToClassSubject = async (req, res) => {
  const { class_id, subject_id, teacher_id } = req.body;
  try {
    const result = await pool.query(

      // `INSERT INTO class_subject_teachers (class_id, subject_id, teacher_id)
      `INSERT INTO class_subject_teachers (class_id, subject_id, teacher_id)

       VALUES ($1, $2, $3) ON CONFLICT (class_id, subject_id) 
       DO UPDATE SET teacher_id = EXCLUDED.teacher_id RETURNING *`,
      [class_id, subject_id, teacher_id]
    );
    res.status(201).json({ message: "Teacher assigned", assignment: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// export const getClassSubjectTeachers = async (req, res) => {
//   const { class_id } = req.params;
//   try {
//     const result = await pool.query(
//       `SELECT s.id as subject_id, s.name as subject_name, u.first_name, u.last_name 
//        FROM class_subject_teachers cst 
//        JOIN subjects s ON cst.subject_id = s.id 
//        JOIN users u ON cst.teacher_id = u.id WHERE cst.class_id = $1`,
//       [class_id]
//     );
//     res.json(result.rows);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };



export const getClassSubjectTeachers = async (req, res) => {
  const { class_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT 
          s.id AS subject_id,
          s.name AS subject_name,
          u.id AS teacher_id,
          u.first_name,
          u.last_name,
          u.email
       FROM class_subject_teachers cst
       JOIN subjects s ON cst.subject_id = s.id
       JOIN users u ON cst.teacher_id = u.id
       WHERE cst.class_id = $1`,
      [class_id]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const removeTeacherFromClassSubject = async (req, res) => {
  const { class_id, subject_id } = req.body;
  try {
    await pool.query(`DELETE FROM class_subject_teachers WHERE class_id = $1 AND subject_id = $2`, [class_id, subject_id]);
    res.json({ message: "Teacher removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getTeacherSubjects = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const result = await pool.query(
      `SELECT cst.id, c.name AS class_name, s.name AS subject_name 
       FROM class_subject_teachers cst 
       JOIN classes c ON c.id = cst.class_id 
       JOIN subjects s ON s.id = cst.subject_id 
       WHERE cst.teacher_id = $1`,
      [teacherId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch subjects" });
  }
};