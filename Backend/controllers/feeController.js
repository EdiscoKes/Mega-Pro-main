



const pool = require("../config/db");

  const sendNotification = require('../utils/sendNotification');


/* =====================================================
   ADMIN: CREATE OR UPDATE STUDENT FEE
===================================================== */
exports.createOrUpdateFee = async (req, res) => {
  try {
    const { student_id, class_id, term, total_due } = req.body;

    if (!student_id || !term || !total_due) {
      return res.status(400).json({
        message: "student_id, term, and total_due are required",
      });
    }

    const existing = await pool.query(
      `SELECT * FROM fees WHERE student_id = $1 AND term = $2`,
      [student_id, term]
    );

    let result;

    if (existing.rows.length > 0) {
      result = await pool.query(
        `UPDATE fees
         SET total_due = $1,
             class_id = $2,
             last_updated = NOW()
         WHERE student_id = $3 AND term = $4
         RETURNING *`,
        [total_due, class_id, student_id, term]
      );
    } else {
      result = await pool.query(
        `INSERT INTO fees (student_id, class_id, term, total_due)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [student_id, class_id, term, total_due]
      );
    }

    res.status(201).json({
      message: "Fee record saved successfully",
      fee: result.rows[0],
    });
  } catch (error) {
    console.error("❌ Fee save error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   ADMIN: RECORD PAYMENT
===================================================== */
exports.recordPayment = async (req, res) => {
  try {
    const { fee_id, amount, metadata } = req.body;
    const paidBy = req.user.id;

    if (!fee_id || !amount) {
      return res
        .status(400)
        .json({ message: "fee_id and amount are required" });
    }

    const feeResult = await pool.query(
      `SELECT * FROM fees WHERE id = $1`,
      [fee_id]
    );

    if (feeResult.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    const fee = feeResult.rows[0];
    const newPaid = Number(fee.amount_paid) + Number(amount);
    const balance = Number(fee.total_due) - newPaid;

    let status = "pending";
    if (balance <= 0) status = "paid";
    else if (newPaid > 0) status = "partial";

    await pool.query(
      `INSERT INTO fee_payments (fee_id, amount, paid_by, metadata)
       VALUES ($1, $2, $3, $4)`,
      [fee_id, amount, paidBy, metadata || {}]
    );

    const updated = await pool.query(
      `UPDATE fees
       SET amount_paid = $1,
           status = $2,
           last_updated = NOW()
       WHERE id = $3
       RETURNING *`,
      [newPaid, status, fee_id]
    );

    res.status(200).json({
      message: "Payment recorded successfully",
      fee: updated.rows[0],
      outstanding_balance: balance > 0 ? balance : 0,
      credit: balance < 0 ? Math.abs(balance) : 0,
    });
  } catch (error) {
    console.error("❌ Payment error:", error);
    res.status(500).json({ message: "Server error" });
  }



// After updating fee record
const outstanding = Number(fee.total_due) - newPaid;

if (outstanding > 0 || newPaid > 0) {  // notify on change
  // Get parent
  const student = await pool.query(
    'SELECT parent_id FROM students WHERE id = $1',
    [studentId]  // you need to have studentId available
  );
  const parentId = student.rows[0]?.parent_id;

  if (parentId) {
    await sendNotification({
      title: outstanding > 0 ? "Fee Reminder" : "Payment Received",
      message: outstanding > 0 
        ? `Outstanding: GHS ${outstanding.toFixed(2)} for ${term}`
        : `Payment of GHS ${amount} received. Thank you!`,
      type: 'fee',
      target_user_id: parentId,
      created_by: req.user.id,
      priority: outstanding > 0 ? 'normal' : 'low',
      metadata: { feeId, term, amount }
    });
  }
}
};



exports.getAllFees = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        f.id,
        CONCAT(s.first_name, ' ', s.last_name) AS student_name,
        COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,  -- Priority: fee → student current class
        f.term,
        f.total_due,
        f.amount_paid,
        (f.total_due - f.amount_paid) AS outstanding_balance,
        CASE 
          WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
          ELSE 0 
        END AS credit,
        f.status,
        f.last_updated
      FROM fees f
      JOIN students s ON s.id = f.student_id
      LEFT JOIN classes c ON c.id = f.class_id                -- Fee's class (if set)
      LEFT JOIN classes s_class ON s_class.id = s.class_id    -- Student's current class (fallback)
      ORDER BY s.first_name ASC
    `);

    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ getAllFees error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   PARENT: VIEW CHILD FEES
===================================================== */
exports.getParentFeeSummary = async (req, res) => {
  try {
    const { student_id } = req.params;

    const { rows } = await pool.query(
      `
      SELECT
        id,
        term,
        total_due,
        amount_paid,
        (total_due - amount_paid) AS outstanding_balance,
        CASE
          WHEN amount_paid > total_due
          THEN (amount_paid - total_due)
          ELSE 0
        END AS credit,
        status,
        last_updated
      FROM fees
      WHERE student_id = $1
      ORDER BY last_updated DESC
      `,
      [student_id]
    );

    res.status(200).json(rows);
  } catch (error) {
    console.error("❌ Parent fee error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   ADMIN: CLASS FEE SUMMARY
===================================================== */
exports.getClassFeeSummary = async (req, res) => {
  try {
    const { class_id } = req.params;

    const { rows } = await pool.query(
      `
      SELECT
        CONCAT(s.first_name, ' ', s.last_name) AS student_name,
        f.term,
        f.total_due,
        f.amount_paid,
        (f.total_due - f.amount_paid) AS outstanding_balance,
        f.status
      FROM fees f
      JOIN students s ON s.id = f.student_id
      WHERE f.class_id = $1
      ORDER BY s.first_name
      `,
      [class_id]
    );

    res.status(200).json(rows);
  } catch (error) {
    console.error("❌ Class fee error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   ADMIN: DELETE FEE RECORD
===================================================== */
exports.deleteFee = async (req, res) => {
  try {
    const { fee_id } = req.params;

    // 1. Check if fee exists
    const feeCheck = await pool.query(
      'SELECT id FROM fees WHERE id = $1',
      [fee_id]
    );
    if (feeCheck.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    // 2. Delete related payments first (to maintain referential integrity)
    await pool.query(
      'DELETE FROM fee_payments WHERE fee_id = $1',
      [fee_id]
    );

    // 3. Delete the fee record
    const result = await pool.query(
      'DELETE FROM fees WHERE id = $1 RETURNING id, student_id, term',
      [fee_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    const deletedFee = result.rows[0];

    res.status(200).json({
      message: "Fee record deleted successfully",
      deleted: {
        id: deletedFee.id,
        student_id: deletedFee.student_id,
        term: deletedFee.term,
      },
    });
  } catch (error) {
    console.error("❌ Delete fee error:", error);
    res.status(500).json({ 
      message: "Server error while deleting fee record",
      error: error.message 
    });
  }
};



// Get all fees for a specific student (for student details page)
exports.getStudentFees = async (req, res) => {
  try {
    const { id: studentId } = req.params;

    const query = `
      SELECT
        f.id,
        f.term,
        f.total_due,
        f.amount_paid,
        (f.total_due - f.amount_paid) AS outstanding_balance,
        CASE
          WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
          ELSE 0
        END AS credit,
        f.status,
        f.last_updated
      FROM fees f
      WHERE f.student_id = $1
      ORDER BY f.last_updated DESC
    `;

    const { rows } = await pool.query(query, [studentId]);

    res.status(200).json({
      fees: rows, // Always return array (even empty)
    });
  } catch (error) {
    console.error("❌ Get student fees error:", error);
    res.status(500).json({ message: "Server error" });
  }
};