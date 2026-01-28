import pool from "../config/db.js";

// ✅ Add lesson note
export const addLessonNote = async (req, res) => {
  const { class_id, subject_id, title, content } = req.body;
  const teacher_id = req.user.id;

  try {
    const result = await pool.query(
      `INSERT INTO lesson_notes (class_id, subject_id, teacher_id, title, content)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [class_id, subject_id, teacher_id, title, content]
    );
    res.status(201).json({ message: "Lesson note submitted", note: result.rows[0] });
  } catch (error) {
    console.error("Error adding lesson note:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all lesson notes for a class
export const getLessonNotesByClass = async (req, res) => {
  const { class_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT ln.*, s.name AS subject_name, u.first_name AS teacher_first_name, u.last_name AS teacher_last_name
       FROM lesson_notes ln
       LEFT JOIN subjects s ON s.id = ln.subject_id
       LEFT JOIN users u ON u.id = ln.teacher_id
       WHERE ln.class_id = $1
       ORDER BY ln.submitted_at DESC`,
      [class_id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching lesson notes:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Admin reviews a lesson note
export const reviewLessonNote = async (req, res) => {
  const { note_id } = req.params;
  const { review_comments, status } = req.body;
  const reviewed_by = req.user.id;

  try {
    await pool.query(
      `UPDATE lesson_notes
       SET review_comments = $1, status = $2, reviewed_by = $3, reviewed_at = now()
       WHERE id = $4`,
      [review_comments, status || "reviewed", reviewed_by, note_id]
    );

    res.status(200).json({ message: "Lesson note reviewed successfully" });
  } catch (error) {
    console.error("Error reviewing note:", error);
    res.status(500).json({ message: "Server error" });
  }
};
