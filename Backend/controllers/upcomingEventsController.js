

const pool = require('../config/db');

/* ===================== CREATE EVENT ===================== */
exports.createEvent = async (req, res) => {
  const {
    title,
    event_date,
    end_date,
    start_time,
    end_time,
    description,
    role = "all", // null = visible to all roles
    is_all_day = false
  } = req.body;

  if (!title || !event_date) {
    return res.status(400).json({ error: "Title and event date are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO upcoming_events 
       (title, event_date, end_date, start_time, end_time, description, role, is_all_day, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [
        title,
        event_date,
        end_date,
        start_time,
        end_time,
        description,
        role,
        is_all_day,
        req.user.id
      ]
    );

    res.status(201).json({
      message: "Upcoming event created successfully",
      event: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create event" });
  }
};

/* ===================== GET ALL EVENTS (ADMIN) ===================== */
exports.getAllEvents = async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM upcoming_events
       ORDER BY event_date ASC, start_time ASC`
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
};

/* ===================== GET ACTIVE EVENTS (ROLE FILTERED) ===================== */
exports.getActiveEvents = async (req, res) => {
  const userRole = req.user.role; // 👈 important

  try {
    const { rows } = await pool.query(
      `SELECT id, title, event_date, end_date, start_time, end_time, description, role, is_all_day
       FROM upcoming_events
       WHERE is_active = true
         AND event_date >= CURRENT_DATE
       AND (role = $1 OR role = 'all')
       ORDER BY event_date ASC, start_time ASC`,
      [userRole]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch active events" });
  }
};

/* ===================== UPDATE EVENT ===================== */
exports.updateEvent = async (req, res) => {
  const { id } = req.params;
  const {
    title,
    event_date,
    start_time,
    end_time,
    description,
    role,
    is_active
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE upcoming_events
       SET title = $1,
           event_date = $2,
           start_time = $3,
           end_time = $4,
           description = $5,
           role = $6,
           is_active = $7,
           updated_at = NOW()
       WHERE id = $8
       RETURNING *`,
      [
        title,
        event_date,
        start_time,
        end_time,
        description,
        role,
        is_active,
        id
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json({
      message: "Event updated successfully",
      event: result.rows[0]
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to update event" });
  }
};

/* ===================== DELETE EVENT ===================== */
exports.deleteEvent = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `DELETE FROM upcoming_events WHERE id = $1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json({ message: "Event deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: "Failed to delete event" });
  }
};