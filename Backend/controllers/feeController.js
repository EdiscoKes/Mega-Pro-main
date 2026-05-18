



const pool = require("../config/db");

  // const sendNotification = require('../utils/sendNotification');
  const { sendNotification } = require('../utils/sendNotification');


/* =====================================================
   ADMIN: CREATE OR UPDATE STUDENT FEE
===================================================== */
// exports.createOrUpdateFee = async (req, res) => {
//   try {
//     const { student_id, class_id, term, total_due } = req.body;

//     if (!student_id || !term || !total_due) {
//       return res.status(400).json({
//         message: "student_id, term, and total_due are required",
//       });
//     }

//     const existing = await pool.query(
//       `SELECT * FROM fees WHERE student_id = $1 AND term = $2`,
//       [student_id, term]
//     );

//     let result;

//     if (existing.rows.length > 0) {
//       result = await pool.query(
//         `UPDATE fees
//          SET total_due = $1,
//              class_id = $2,
//              last_updated = NOW()
//          WHERE student_id = $3 AND term = $4
//          RETURNING *`,
//         [total_due, class_id, student_id, term]
//       );
//     } else {
//       result = await pool.query(
//         `INSERT INTO fees (student_id, class_id, term, total_due)
//          VALUES ($1, $2, $3, $4)
//          RETURNING *`,
//         [student_id, class_id, term, total_due]
//       );
//     }

//     res.status(201).json({
//       message: "Fee record saved successfully",
//       fee: result.rows[0],
//     });
//   } catch (error) {
//     console.error("❌ Fee save error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


exports.createOrUpdateFee = async (req, res) => {
  try {
    const { student_id, class_id, term, total_due, due_date, notes } = req.body;
    const created_by = req.user.id;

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
        `

        UPDATE fees
SET total_due = $1,
    class_id = $2,
    due_date = COALESCE($3, due_date),
    notes = $4,
    last_updated = NOW()
WHERE student_id = $5 AND term = $6
RETURNING *
        `,
        [total_due, class_id, due_date || null, notes || null, student_id, term]
      );
    } else {
      result = await pool.query(
        `
        INSERT INTO fees (
          student_id,
          class_id,
          term,
          total_due,
          due_date,
          notes,
          created_by
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
        `,
        [student_id, class_id, term, total_due, due_date || null, notes || null, created_by]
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


// exports.recordPayment = async (req, res) => {
//   try {
//     const { fee_id, amount, metadata } = req.body;
//     const paidBy = req.user.id;

//     if (!fee_id || !amount) {
//       return res
//         .status(400)
//         .json({ message: "fee_id and amount are required" });
//     }

//     const feeResult = await pool.query(
//       `SELECT * FROM fees WHERE id = $1`,
//       [fee_id]
//     );

//     if (feeResult.rows.length === 0) {
//       return res.status(404).json({ message: "Fee record not found" });
//     }

//     const fee = feeResult.rows[0];
//     const newPaid = Number(fee.amount_paid) + Number(amount);
//     const balance = Number(fee.total_due) - newPaid;

//     let status = "pending";
//     if (balance <= 0) status = "paid";
//     else if (newPaid > 0) status = "partial";

//     await pool.query(
//       `INSERT INTO fee_payments (fee_id, amount, paid_by, metadata)
//        VALUES ($1, $2, $3, $4)`,
//       [fee_id, amount, paidBy, metadata || {}]
//     );

//     const updated = await pool.query(
//       `UPDATE fees
//        SET amount_paid = $1,
//            status = $2,
//            last_updated = NOW()
//        WHERE id = $3
//        RETURNING *`,
//       [newPaid, status, fee_id]
//     );

//     res.status(200).json({
//       message: "Payment recorded successfully",
//       fee: updated.rows[0],
//       outstanding_balance: balance > 0 ? balance : 0,
//       credit: balance < 0 ? Math.abs(balance) : 0,
//     });
//   } catch (error) {
//     console.error("❌ Payment error:", error);
//     res.status(500).json({ message: "Server error" });
//   }


// exports.recordPayment = async (req, res) => {
//   try {
//     const { fee_id, amount, metadata } = req.body;
//     const paidBy = req.user.id;

//     if (!fee_id || !amount) {
//       return res.status(400).json({
//         message: "fee_id and amount are required",
//       });
//     }

//     // 1. Get fee
//     const feeResult = await pool.query(
//       `SELECT * FROM fees WHERE id = $1`,
//       [fee_id]
//     );

//     if (feeResult.rows.length === 0) {
//       return res.status(404).json({ message: "Fee record not found" });
//     }

//     const fee = feeResult.rows[0];

//     // 2. Calculate new values
//     const newPaid = Number(fee.amount_paid || 0) + Number(amount);
//     const balance = Number(fee.total_due || 0) - newPaid;

//     let status = "pending";
//     if (balance <= 0) status = "paid";
//     else if (newPaid > 0) status = "partial";

//     // 3. Save payment
//     await pool.query(
//       `
//       INSERT INTO fee_payments (fee_id, amount, paid_by, metadata)
//       VALUES ($1, $2, $3, $4)
//       `,
//       [fee_id, amount, paidBy, metadata || {}]
//     );

//     // 4. Update fee
//     const updated = await pool.query(
//       `
//       UPDATE fees
//       SET amount_paid = $1,
//           status = $2,
//           last_updated = NOW()
//       WHERE id = $3
//       RETURNING *
//       `,
//       [newPaid, status, fee_id]
//     );

//     // 5. GET STUDENT (FIXED)
//     const studentResult = await pool.query(
//       `SELECT parent_id FROM students WHERE id = $1`,
//       [fee.student_id]
//     );

//     const parentId = studentResult.rows[0]?.parent_id;

//     // 6. SEND NOTIFICATION (SAFE INSIDE TRY)
//     if (parentId) {
//       await sendNotification({
//         title: balance > 0 ? "Fee Reminder" : "Payment Received",
//         message:
//           balance > 0
//             ? `Outstanding balance: GHS ${balance.toFixed(2)}`
//             : `Payment of GHS ${amount} received successfully.`,
//         type: "fee",
//         target_user_id: parentId,
//         created_by: paidBy,
//         priority: balance > 0 ? "normal" : "low",
//         metadata: {
//           fee_id,
//           amount,
//           term: fee.term,
//         },
//       });
//     }

//     // 7. RESPONSE
//     return res.status(200).json({
//       message: "Payment recorded successfully",
//       fee: updated.rows[0],
//       outstanding_balance: Math.max(balance, 0),
//       credit: balance < 0 ? Math.abs(balance) : 0,
//     });

//   } catch (error) {
//     console.error("❌ Payment error:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

exports.recordPayment = async (req, res) => {
  try {
    const { fee_id, amount, metadata } = req.body;
    const paidBy = req.user.id;

    if (!fee_id || !amount) {
      return res.status(400).json({
        message: "fee_id and amount are required",
      });
    }

    // 1. Get fee
    const feeResult = await pool.query(
      `SELECT * FROM fees WHERE id = $1`,
      [fee_id]
    );

    if (feeResult.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    const fee = feeResult.rows[0];

    // 2. Calculate updated values
    const newPaid =
      Number(fee.amount_paid || 0) + Number(amount);

    const outstanding =
      Number(fee.total_due || 0) - newPaid;

    let status = "pending";
    if (outstanding <= 0) status = "paid";
    else if (newPaid > 0) status = "partial";

    const studentId = fee.student_id;

    // 3. Save payment
    await pool.query(
      `
      INSERT INTO fee_payments (fee_id, amount, paid_by, metadata)
      VALUES ($1, $2, $3, $4)
      `,
      [fee_id, amount, paidBy, metadata || {}]
    );

    // 4. Update fee
    const updated = await pool.query(
      `
      UPDATE fees
      SET amount_paid = $1,
          status = $2,
          
          last_updated = NOW()
      WHERE id = $3
      RETURNING *
      `,
      [newPaid, status, fee_id]
    );

    // 5. Get parent safely
    const studentResult = await pool.query(
      `
      SELECT parent_id FROM students WHERE id = $1
      `,
      [studentId]
    );

    const parentId = studentResult.rows[0]?.parent_id;

    // 6. Notification (FIXED + CLEAN)
    if (parentId && (outstanding >= 0 || newPaid > 0)) {
      await sendNotification({
        title: outstanding > 0 ? "Fee Reminder" : "Payment Received",
        message:
          outstanding > 0
            ? `Outstanding: GHS ${outstanding.toFixed(2)}`
            : `Payment of GHS ${amount} received.`,
        type: "fee",
        target_user_id: parentId,
        created_by: paidBy,
        priority: outstanding > 0 ? "normal" : "low",
        metadata: {
          fee_id,
          amount,
          term: fee.term,
        },
      });
    }

    // 7. Response
    return res.status(200).json({
      message: "Payment recorded successfully",
      fee: updated.rows[0],
      outstanding_balance: Math.max(outstanding, 0),
      credit: outstanding < 0 ? Math.abs(outstanding) : 0,
    });

  } catch (error) {
    console.error("❌ Payment error:", error);
    return res.status(500).json({ message: "Server error" });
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
// exports.getParentFeeSummary = async (req, res) => {
//   try {
//     const { student_id } = req.params;

//     const { rows } = await pool.query(
     
//       `
//       SELECT
//   id,
//   term,
//   total_due,
//   amount_paid,
//   notes,
//   due_date,

//   (total_due - amount_paid) AS outstanding_balance,

//   CASE
//     WHEN amount_paid > total_due
//     THEN (amount_paid - total_due)
//     ELSE 0
//   END AS credit,

//   status,
//   last_updated

// FROM fees
// WHERE student_id = $1
// ORDER BY last_updated DESC
//       `
//       [student_id]
//     );

//     res.status(200).json(rows);
//   } catch (error) {
//     console.error("❌ Parent fee error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// exports.getParentFeeSummary = async (req, res) => {
//   try {
//     const { student_id } = req.params;

//     const { rows } = await pool.query(
//       `
//       SELECT
//         id,
//         term,
//         total_due,
//         amount_paid,
//         notes,
    
//         due_date,

//         (total_due - amount_paid) AS outstanding_balance,

//         CASE
//           WHEN amount_paid > total_due
//           THEN (amount_paid - total_due)
//           ELSE 0
//         END AS credit,

//         status,
//         last_updated

//       FROM fees
//       WHERE student_id = $1
//       ORDER BY last_updated DESC
//       `,
//       [student_id] // ← COMMA WAS MISSING BEFORE THIS
//     );

//     res.status(200).json(rows);

//   } catch (error) {
//     console.error("❌ Parent fee error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };




exports.getParentFeeSummary = async (req, res) => {
  try {
    const { student_id } = req.params;

    const { rows } = await pool.query(
      `
      SELECT
        f.id,
        f.term,
        f.total_due,
        f.amount_paid,
        f.due_date,

        -- GET NOTE FROM PAYMENT METADATA
        fp.metadata->>'note' AS notes,

        (f.total_due - f.amount_paid) AS outstanding_balance,

        CASE
          WHEN f.amount_paid > f.total_due
          THEN (f.amount_paid - f.total_due)
          ELSE 0
        END AS credit,

        f.status,
        f.last_updated

      FROM fees f

      LEFT JOIN fee_payments fp
      ON fp.fee_id = f.id

      WHERE f.student_id = $1

      ORDER BY f.last_updated DESC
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


//     SELECT 
//   f.id,
//   CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//   COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,
//   f.term,
//   f.total_due,
//   f.amount_paid,
//   (f.total_due - f.amount_paid) AS outstanding_balance,
//   CASE 
//     WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
//     ELSE 0 
//   END AS credit,
//   f.status,
//   f.due_date,
//   f.last_updated
// FROM fees f

    const query = `
     SELECT 
  f.id,
  CONCAT(s.first_name, ' ', s.last_name) AS student_name,
  COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,
  f.term,
  f.total_due,
  f.amount_paid,
  (f.total_due - f.amount_paid) AS outstanding_balance,
  CASE 
    WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
    ELSE 0 
  END AS credit,
  f.status,
  f.due_date,
  f.last_updated
FROM fees f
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




// /* =====================================================
//    ADMIN: GET SINGLE FEE DETAILS
// ===================================================== */
// exports.getFeeDetails = async (req, res) => {
//   try {
//     const { fee_id } = req.params;

//     const feeQuery = `
//       SELECT
//         f.id,
//         f.term,
//         f.total_due,
//         f.amount_paid,
//         f.notes,
//         f.due_date,
//         f.status,
//         f.last_updated,
//         f.created_by,

//         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//         s.admission_no,

//         COALESCE(c.name, 'No Class') AS class_name,

//         CONCAT(u.first_name, ' ', u.last_name) AS created_by_name,

//         (f.total_due - f.amount_paid) AS outstanding_balance,

//         CASE
//           WHEN f.amount_paid > f.total_due
//           THEN (f.amount_paid - f.total_due)
//           ELSE 0
//         END AS credit

//       FROM fees f

//       JOIN students s
//       ON s.id = f.student_id

//       LEFT JOIN classes c
//       ON c.id = f.class_id

//       LEFT JOIN users u
//       ON u.id = f.created_by

//       WHERE f.id = $1
//     `;

//     const feeResult = await pool.query(
//       feeQuery,
//       [fee_id]
//     );

//     if (feeResult.rows.length === 0) {
//       return res.status(404).json({
//         message: "Fee not found",
//       });
//     }

//     const paymentsResult = await pool.query(
//       `
//       SELECT
//         fp.id,
//         fp.amount,
//         fp.metadata,
//         fp.created_at,

//         CONCAT(u.first_name, ' ', u.last_name)
//         AS paid_by_name

//       FROM fee_payments fp

//       LEFT JOIN users u
//       ON u.id = fp.paid_by

//       WHERE fp.fee_id = $1

//       ORDER BY fp.created_at DESC
//       `,
//       [fee_id]
//     );

//     res.status(200).json({
//       fee: feeResult.rows[0],
//       payments: paymentsResult.rows,
//     });

//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// };


exports.getFeeDetails = async (req, res) => {
  try {
    const { fee_id } = req.params;

    const feeResult = await pool.query(
  `
  SELECT
    f.*,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    s.admission_no,
    COALESCE(c.name, 'No Class') AS class_name,
    CONCAT(u.first_name, ' ', u.last_name) AS created_by_name,

    COALESCE(f.total_due, 0) - COALESCE(f.amount_paid, 0) AS outstanding_balance,

    CASE
      WHEN COALESCE(f.amount_paid,0) > COALESCE(f.total_due,0)
      THEN (COALESCE(f.amount_paid,0) - COALESCE(f.total_due,0))
      ELSE 0
    END AS credit

  FROM fees f
  JOIN students s ON s.id = f.student_id
  LEFT JOIN classes c ON c.id = f.class_id
  LEFT JOIN users u ON u.id = f.created_by
  WHERE f.id = $1
  `,
  [fee_id]
);
    if (feeResult.rows.length === 0) {
      return res.status(404).json({ message: "Fee not found" });
    }

    const payments = await pool.query(
      `
      SELECT
        fp.id,
        fp.amount,
        fp.metadata,
        fp.created_at,
        CONCAT(u.first_name, ' ', u.last_name) AS paid_by_name
      FROM fee_payments fp
      LEFT JOIN users u ON u.id = fp.paid_by
      WHERE fp.fee_id = $1
      ORDER BY fp.created_at DESC
      `,
      [fee_id]
    );

    res.status(200).json({
      fee: feeResult.rows[0],
      payments: payments.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};