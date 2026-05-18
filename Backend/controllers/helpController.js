const pool = require('../config/db');

// Create Ticket
exports.createTicket = async (req, res) => {
  const { subject, message } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `INSERT INTO help_tickets (user_id, subject, message)
       VALUES ($1, $2, $3) RETURNING *`,
      [userId, subject, message]
    );

    res.status(201).json({ 
      message: "Complaint submitted successfully", 
      ticket: result.rows[0] 
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to submit ticket" });
  }
};

// Get User's Own Tickets
exports.getMyTickets = async (req, res) => {
  const userId = req.user.id;

  const { rows } = await pool.query(
    `SELECT * FROM help_tickets WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  res.json(rows);
};

// Admin: Get All Tickets
exports.getAllTickets = async (req, res) => {
  const { rows } = await pool.query(`
    SELECT t.*, u.first_name, u.last_name, u.role 
    FROM help_tickets t
    JOIN users u ON u.id = t.user_id
    ORDER BY t.created_at DESC
  `);
  res.json(rows);
};

// Admin: Reply to Ticket
exports.replyToTicket = async (req, res) => {
  const { ticketId } = req.params;
  const { message } = req.body;
  const adminId = req.user.id;

  try {
    await pool.query(
      `INSERT INTO help_replies (ticket_id, replied_by, message)
       VALUES ($1, $2, $3)`,
      [ticketId, adminId, message]
    );

    res.json({ message: "Reply sent successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send reply" });
  }
};

// Get Replies for a Ticket (User can only see their own ticket replies)
exports.getTicketReplies = async (req, res) => {
  const { ticketId } = req.params;
  const userId = req.user.id;

  const { rows } = await pool.query(`
    SELECT r.*, u.first_name, u.last_name, u.role 
    FROM help_replies r
    JOIN users u ON u.id = r.replied_by
    WHERE r.ticket_id = $1
    ORDER BY r.created_at ASC
  `, [ticketId]);

  res.json(rows);
};

// Create FAQ (Admin Only)
exports.createFaq = async (req, res) => {
  const { question, answer, target_role = 'all' } = req.body;

  const result = await pool.query(
    `INSERT INTO faqs (question, answer, target_role, created_by)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [question, answer, target_role, req.user.id]
  );

  res.status(201).json(result.rows[0]);
};

// Get FAQs (Filtered by user role)
exports.getFaqs = async (req, res) => {
  const userRole = req.user.role?.toLowerCase();

  const { rows } = await pool.query(`
    SELECT * FROM faqs 
    WHERE is_active = true 
      AND (target_role = 'all' OR target_role = $1)
    ORDER BY created_at DESC
  `, [userRole]);

  res.json(rows);
};



// Admin: Delete Ticket
exports.deleteTicket = async (req, res) => {
  const { ticketId } = req.params;
  const adminId = req.user.id;

  try {
    // Optional: Check if ticket exists
    const check = await pool.query('SELECT id FROM help_tickets WHERE id = $1', [ticketId]);
    if (check.rowCount === 0) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    await pool.query('DELETE FROM help_tickets WHERE id = $1', [ticketId]);

    res.json({ message: "Ticket deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete ticket" });
  }
};