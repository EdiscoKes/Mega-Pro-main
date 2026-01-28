import pool from "../config/db.js";

// 📅 Create or Update Timetable Entry
export const createOrUpdateTimetable = async (req, res) => {
  try {
    const { class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room } = req.body;

    if (!class_id || !subject_id || !day_of_week || !start_time || !end_time) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const result = await pool.query(
      `INSERT INTO timetables (class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (class_id, subject_id, day_of_week, start_time)
       DO UPDATE SET
          teacher_id = EXCLUDED.teacher_id,
          end_time = EXCLUDED.end_time,
          room = EXCLUDED.room,
          updated_at = now()
       RETURNING *;`,
      [class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room]
    );

    res.json({ message: "Timetable entry saved successfully", data: result.rows[0] });
  } catch (error) {
    console.error("❌ Error saving timetable:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 🏫 View Class Timetable
export const getClassTimetable = async (req, res) => {
  try {
    const { class_id } = req.params;

    const result = await pool.query(
      `SELECT t.*, s.name AS subject_name, u.name AS teacher_name
       FROM timetables t
       JOIN subjects s ON t.subject_id = s.id
       LEFT JOIN users u ON t.teacher_id = u.id
       WHERE t.class_id = $1
       ORDER BY
         CASE day_of_week
           WHEN 'Monday' THEN 1
           WHEN 'Tuesday' THEN 2
           WHEN 'Wednesday' THEN 3
           WHEN 'Thursday' THEN 4
           WHEN 'Friday' THEN 5
           WHEN 'Saturday' THEN 6
         END,
         t.start_time;`,
      [class_id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("❌ Error fetching timetable:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 👩‍🏫 View Teacher Timetable
export const getTeacherTimetable = async (req, res) => {
  try {
    const teacher_id = req.user.id;

    const result = await pool.query(
      `SELECT t.*, s.name AS subject_name, c.name AS class_name
       FROM timetables t
       JOIN subjects s ON t.subject_id = s.id
       JOIN classes c ON t.class_id = c.id
       WHERE t.teacher_id = $1
       ORDER BY
         CASE day_of_week
           WHEN 'Monday' THEN 1
           WHEN 'Tuesday' THEN 2
           WHEN 'Wednesday' THEN 3
           WHEN 'Thursday' THEN 4
           WHEN 'Friday' THEN 5
           WHEN 'Saturday' THEN 6
         END,
         t.start_time;`,
      [teacher_id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("❌ Error fetching teacher timetable:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 🗑️ Delete Timetable Entry
export const deleteTimetableEntry = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(`DELETE FROM timetables WHERE id = $1`, [id]);
    res.json({ message: "Timetable entry deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting timetable entry:", error);
    res.status(500).json({ message: "Server error" });
  }
};
