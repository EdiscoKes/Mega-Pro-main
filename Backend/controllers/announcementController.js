const pool = require('../config/db');

// ✅ Create a new announcement (Admin or Teacher)
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, body, target, expires_at } = req.body;
    const posted_by = req.user.id;

    if (!title || !body) {
      return res.status(400).json({ message: 'Title and body are required' });
    }

    const query = `
      INSERT INTO announcements (title, body, target, posted_by, expires_at)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const values = [title, body, target || 'all', posted_by, expires_at || null];
    const { rows } = await pool.query(query, values);

    res.status(201).json({
      message: 'Announcement created successfully',
      announcement: rows[0],
    });
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({ message: 'Error creating announcement' });
  }
};

// ✅ Get all active announcements (Students, Parents, Teachers)
exports.getActiveAnnouncements = async (req, res) => {
  try {
    const now = new Date();
    const query = `
      SELECT a.*, u.username AS posted_by_name
      FROM announcements a
      LEFT JOIN users u ON a.posted_by = u.id
      WHERE (a.expires_at IS NULL OR a.expires_at > $1)
      ORDER BY a.posted_at DESC;
    `;
    const { rows } = await pool.query(query, [now]);

    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({ message: 'Error fetching announcements' });
  }
};

// ✅ Get announcements by target audience (Admin/Parent/Teacher/Student)
exports.getAnnouncementsByTarget = async (req, res) => {
  try {
    const { target } = req.params;
    const query = `
      SELECT a.*, u.username AS posted_by_name
      FROM announcements a
      LEFT JOIN users u ON a.posted_by = u.id
      WHERE a.target = $1
      ORDER BY a.posted_at DESC;
    `;
    const { rows } = await pool.query(query, [target]);

    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching announcements by target:', error);
    res.status(500).json({ message: 'Error fetching announcements' });
  }
};

// ✅ Delete announcement (Admin only)
exports.deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM announcements WHERE id = $1', [id]);
    res.status(200).json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({ message: 'Error deleting announcement' });
  }
};
