



// const pool = require("../config/db");

// // const sendNotification = require('../utils/sendNotification');
// const { sendNotification } = require('../utils/sendNotification');


// // exports.createOrUpdateFee = async (req, res) => {
// //   try {
// //     const {
// //       student_id,
// //       class_id,
// //       term,
// //       semester_id,
// //       total_due,
// //       due_date,
// //       notes
// //     } = req.body;

// //     const created_by = req.user.id;

// //     if (!student_id || !term || !semester_id || !total_due) {
// //       return res.status(400).json({
// //         message: "student_id, term, semester_id, and total_due are required",
// //       });
// //     }

// //     const existing = await pool.query(
// //       `
// //       SELECT * FROM fees
// //       WHERE student_id = $1
// //       AND term = $2
// //       AND semester_id = $3
// //       `,
// //       [student_id, term, semester_id]
// //     );

// //     let result;

// //     if (existing.rows.length > 0) {
// //       result = await pool.query(
// //         `
// //         UPDATE fees
// //         SET total_due = $1,
// //             class_id = $2,
// //             due_date = COALESCE($3, due_date),
// //             notes = $4,
// //             semester_id = $5,
// //             last_updated = NOW()
// //         WHERE student_id = $6
// //           AND term = $7
// //           AND semester_id = $8
// //         RETURNING *
// //         `,
// //         [
// //           total_due,
// //           class_id,
// //           due_date || null,
// //           notes || null,
// //           semester_id,
// //           student_id,
// //           term,
// //           semester_id
// //         ]
// //       );
// //     } else {
// //       result = await pool.query(
// //         `
// //         INSERT INTO fees (
// //           student_id,
// //           class_id,
// //           term,
// //           semester_id,
// //           total_due,
// //           due_date,
// //           notes,
// //           created_by
// //         )
// //         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
// //         RETURNING *
// //         `,
// //         [
// //           student_id,
// //           class_id,
// //           term,
// //           semester_id,
// //           total_due,
// //           due_date || null,
// //           notes || null,
// //           created_by
// //         ]
// //       );
// //     }

// //     res.status(201).json({
// //       message: "Fee record saved successfully",
// //       fee: result.rows[0],
// //     });

// //   } catch (error) {
// //     console.error("❌ Fee save error:", error);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };


// // // In your controller
// // exports.createOrUpdateFee = async (req, res) => {
// //   try {
// //     const { student_id, class_id, semester_id, total_due, due_date, notes } = req.body;
// //     const created_by = req.user.id;

// //     if (!student_id || !semester_id || !total_due) {
// //       return res.status(400).json({
// //         message: "student_id, semester_id, and total_due are required",
// //       });
// //     }

// //     const existing = await pool.query(
// //       `SELECT * FROM fees WHERE student_id = $1 AND semester_id = $2`,
// //       [student_id, semester_id]
// //     );

// //     let result;

// //     if (existing.rows.length > 0) {
// //       result = await pool.query(
// //         `UPDATE fees
// //          SET total_due = $1, class_id = $2, due_date = COALESCE($3, due_date),
// //              notes = $4, last_updated = NOW()
// //          WHERE student_id = $5 AND semester_id = $6
// //          RETURNING *`,
// //         [total_due, class_id, due_date || null, notes || null, student_id, semester_id]
// //       );
// //     } else {
// //       result = await pool.query(
// //         `INSERT INTO fees (student_id, class_id, semester_id, total_due, due_date, notes, created_by)
// //          VALUES ($1, $2, $3, $4, $5, $6, $7)
// //          RETURNING *`,
// //         [student_id, class_id, semester_id, total_due, due_date || null, notes || null, created_by]
// //       );
// //     }

// //     res.status(201).json({ message: "Fee record saved successfully", fee: result.rows[0] });
// //   } catch (error) {
// //     console.error("❌ Fee save error:", error);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };

// exports.createOrUpdateFee = async (req, res) => {
//   try {
//     const { student_id, class_id, semester_id, total_due, due_date, notes } = req.body;
//     const created_by = req.user.id;

//     // Debug log so you can see exactly what arrives
//     console.log("📥 createOrUpdateFee body:", req.body);

//     if (!student_id || !semester_id || !total_due) {
//       return res.status(400).json({
//         message: `Missing required fields. Got: student_id=${student_id}, semester_id=${semester_id}, total_due=${total_due}`,
//       });
//     }

//     const semId = Number(semester_id);
//     const stuId = Number(student_id);

//     const existing = await pool.query(
//       `SELECT * FROM fees WHERE student_id = $1 AND semester_id = $2`,
//       [stuId, semId]
//     );

//     let result;
//     if (existing.rows.length > 0) {
//       result = await pool.query(
//         `UPDATE fees
//          SET total_due = $1, class_id = $2,
//              due_date = COALESCE($3, due_date),
//              notes = $4, last_updated = NOW()
//          WHERE student_id = $5 AND semester_id = $6
//          RETURNING *`,
//         [Number(total_due), class_id || null, due_date || null, notes || null, stuId, semId]
//       );
//     } else {
//       result = await pool.query(
//         `INSERT INTO fees (student_id, class_id, semester_id, total_due, due_date, notes, created_by)
//          VALUES ($1, $2, $3, $4, $5, $6, $7)
//          RETURNING *`,
//         [stuId, class_id || null, semId, Number(total_due), due_date || null, notes || null, created_by]
//       );
//     }

//     res.status(201).json({ message: "Fee record saved successfully", fee: result.rows[0] });
//   } catch (error) {
//     console.error("❌ Fee save error:", error);
//     res.status(500).json({ message: "Server error", detail: error.message });
//   }
// };


// exports.recordPayment = async (req, res) => {
//   try {



//     const { fee_id, amount, metadata } = req.body;
//     const paidBy = req.user.id;

//     if (!fee_id || !amount) {
//       return res.status(400).json({
//         message: "fee_id and amount are required",
//       });
//     }

//     if (Number(amount) <= 0) {
//       return res.status(400).json({
//         message: "Amount must be greater than zero"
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

//     // 2. Calculate updated values
//     const newPaid =
//       Number(fee.amount_paid || 0) + Number(amount);

//     const outstanding =
//       Number(fee.total_due || 0) - newPaid;

//     let status = "pending";
//     if (outstanding <= 0) status = "paid";
//     else if (newPaid > 0) status = "partial";

//     const studentId = fee.student_id;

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

//     // 5. Get parent safely
//     const studentResult = await pool.query(
//       `
//       SELECT parent_id FROM students WHERE id = $1
//       `,
//       [studentId]
//     );

//     const parentId = studentResult.rows[0]?.parent_id;

//     // 6. Notification (FIXED + CLEAN)
//     if (parentId && (outstanding >= 0 || newPaid > 0)) {
//       await sendNotification({
//         title: outstanding > 0 ? "Fee Reminder" : "Payment Received",
//         message:
//           outstanding > 0
//             ? `Outstanding: GHS ${outstanding.toFixed(2)}`
//             : `Payment of GHS ${amount} received.`,
//         type: "fee",
//         target_user_id: parentId,
//         created_by: paidBy,
//         priority: outstanding > 0 ? "normal" : "low",
//         metadata: {
//           fee_id,
//           amount,
//           term: fee.term,
//         },
//       });
//     }

//     // 7. Response
//     return res.status(200).json({
//       message: "Payment recorded successfully",
//       fee: updated.rows[0],
//       outstanding_balance: Math.max(outstanding, 0),
//       credit: outstanding < 0 ? Math.abs(outstanding) : 0,
//     });

//   } catch (error) {
//     console.error("❌ Payment error:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };



// exports.getAllFees = async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT 
//         f.id,
//         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//         COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,  -- Priority: fee → student current class
//         f.term,
//         f.total_due,
//         f.amount_paid,
//         (f.total_due - f.amount_paid) AS outstanding_balance,
//         CASE 
//           WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
//           ELSE 0 
//         END AS credit,
//         f.status,
//         f.last_updated
//       FROM fees f
//       JOIN students s ON s.id = f.student_id
//       LEFT JOIN classes c ON c.id = f.class_id                -- Fee's class (if set)
//       LEFT JOIN classes s_class ON s_class.id = s.class_id    -- Student's current class (fallback)
//       ORDER BY s.first_name ASC
//     `);

//     res.status(200).json(result.rows);
//   } catch (err) {
//     console.error("❌ getAllFees error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };






// exports.getParentFeeSummary = async (req, res) => {
//   try {
//     const { student_id } = req.params;
//     const { semesterId, term } = req.query;   // ← Added term support

//     // console.log("student_id:", student_id);
//     // console.log("semesterId:", semesterId || "Not provided");
//     // console.log("term:", term || "Not provided");

//     let query = `
//       SELECT
//         f.id,
//         f.term,
//         f.total_due,
//         f.amount_paid,
//         f.due_date,
//         (f.total_due - f.amount_paid) AS outstanding_balance,
//         CASE WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due) ELSE 0 END AS credit,
//         f.status,
//         f.last_updated,
//         f.semester_id,
//         f.class_id,
//         f.notes,
//         f.created_by,
//         (s.first_name || ' ' || s.last_name) AS student_name,
//         c.name AS class_name
//       FROM fees f
//       JOIN students s ON f.student_id = s.id
//       LEFT JOIN classes c ON f.class_id = c.id
//       WHERE f.student_id = $1
//     `;

//     const params = [student_id];
//     let paramCount = 1;

//     // Filter by semester if provided
//     if (semesterId) {
//       paramCount++;
//       params.push(semesterId);
//       query += ` AND f.semester_id = $${paramCount}`;
//     }

//     // Filter by term if provided (This is the new main filter you requested)
//     if (term) {
//       paramCount++;
//       params.push(term);
//       query += ` AND f.term = $${paramCount}`;
//     }

//     query += ` ORDER BY f.last_updated DESC`;

//     const { rows } = await pool.query(query, params);

//     // console.log(`DB RESULT ROWS: ${rows.length}`);

//     // Optional fallback: If term filter returns nothing, return all for the student
//     if (rows.length === 0 && term) {
//       console.log(`⚠️ No fees found for term: "${term}". Returning all fees.`);

//       const fallbackQuery = `
//         SELECT
//           f.id, f.term, f.total_due, f.amount_paid, f.due_date,
//           (f.total_due - f.amount_paid) AS outstanding_balance,
//           CASE WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due) ELSE 0 END AS credit,
//           f.status, f.last_updated, f.semester_id, f.class_id, f.notes, f.created_by,
//           (s.first_name || ' ' || s.last_name) AS student_name,
//           c.name AS class_name
//         FROM fees f
//         JOIN students s ON f.student_id = s.id
//         LEFT JOIN classes c ON f.class_id = c.id
//         WHERE f.student_id = $1
//         ORDER BY f.last_updated DESC
//       `;

//       const fallbackResult = await pool.query(fallbackQuery, [student_id]);
//       return res.status(200).json(fallbackResult.rows);
//     }

//     return res.status(200).json(rows);

//   } catch (error) {
//     console.error("❌ Parent fee error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// /* =====================================================
//    ADMIN: CLASS FEE SUMMARY
// ===================================================== */
// exports.getClassFeeSummary = async (req, res) => {
//   try {
//     const { class_id } = req.params;

//     const { rows } = await pool.query(
//       `
//       SELECT
//         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//         f.term,
//         f.total_due,
//         f.amount_paid,
//         (f.total_due - f.amount_paid) AS outstanding_balance,
//         f.status
//       FROM fees f
//       JOIN students s ON s.id = f.student_id
//       WHERE f.class_id = $1
//       ORDER BY s.first_name
//       `,
//       [class_id]
//     );

//     res.status(200).json(rows);
//   } catch (error) {
//     console.error("❌ Class fee error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// /* =====================================================
//    ADMIN: DELETE FEE RECORD
// ===================================================== */
// exports.deleteFee = async (req, res) => {
//   try {
//     const { fee_id } = req.params;

//     // 1. Check if fee exists
//     const feeCheck = await pool.query(
//       'SELECT id FROM fees WHERE id = $1',
//       [fee_id]
//     );
//     if (feeCheck.rows.length === 0) {
//       return res.status(404).json({ message: "Fee record not found" });
//     }

//     // 2. Delete related payments first (to maintain referential integrity)
//     await pool.query(
//       'DELETE FROM fee_payments WHERE fee_id = $1',
//       [fee_id]
//     );

//     // 3. Delete the fee record
//     const result = await pool.query(
//       'DELETE FROM fees WHERE id = $1 RETURNING id, student_id, term',
//       [fee_id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Fee record not found" });
//     }

//     const deletedFee = result.rows[0];

//     res.status(200).json({
//       message: "Fee record deleted successfully",
//       deleted: {
//         id: deletedFee.id,
//         student_id: deletedFee.student_id,
//         term: deletedFee.term,
//       },
//     });
//   } catch (error) {
//     console.error("❌ Delete fee error:", error);
//     res.status(500).json({
//       message: "Server error while deleting fee record",
//       error: error.message
//     });
//   }
// };



// // Get all fees for a specific student (for student details page)
// exports.getStudentFees = async (req, res) => {
//   try {
//     const { id: studentId } = req.params;




//     const query = `
// SELECT 
//   f.id,
//   CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//   COALESCE(c.name, 'No Class Assigned') AS class_name,
//   f.term,
//   f.total_due,
//   f.amount_paid,
//   (COALESCE(f.total_due,0) - COALESCE(f.amount_paid,0)) AS outstanding_balance,
//   CASE 
//     WHEN COALESCE(f.amount_paid,0) > COALESCE(f.total_due,0)
//     THEN (COALESCE(f.amount_paid,0) - COALESCE(f.total_due,0))
//     ELSE 0 
//   END AS credit,
//   f.status,
//   f.due_date,
//   f.last_updated
// FROM fees f
// JOIN students s ON s.id = f.student_id
// LEFT JOIN classes c ON c.id = f.class_id
// WHERE f.student_id = $1
// `;
//     const { rows } = await pool.query(query, [studentId]);

//     res.status(200).json({
//       fees: rows, // Always return array (even empty)
//     });
//   } catch (error) {
//     console.error("❌ Get student fees error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };




// exports.getFeeDetails = async (req, res) => {
//   try {
//     const { fee_id } = req.params;

//     const feeResult = await pool.query(
//       `
//   SELECT
//     f.*,
//     CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//     s.admission_no,
//     COALESCE(c.name, 'No Class') AS class_name,
//     CONCAT(u.first_name, ' ', u.last_name) AS created_by_name,

//     COALESCE(f.total_due, 0) - COALESCE(f.amount_paid, 0) AS outstanding_balance,

//     CASE
//       WHEN COALESCE(f.amount_paid,0) > COALESCE(f.total_due,0)
//       THEN (COALESCE(f.amount_paid,0) - COALESCE(f.total_due,0))
//       ELSE 0
//     END AS credit

//   FROM fees f
//   JOIN students s ON s.id = f.student_id
//   LEFT JOIN classes c ON c.id = f.class_id
//   LEFT JOIN users u ON u.id = f.created_by
//   WHERE f.id = $1
//   `,
//       [fee_id]
//     );
//     if (feeResult.rows.length === 0) {
//       return res.status(404).json({ message: "Fee not found" });
//     }

//     const payments = await pool.query(
//       `
//       SELECT
//         fp.id,
//         fp.amount,
//         fp.metadata,
//         fp.created_at,
//         CONCAT(u.first_name, ' ', u.last_name) AS paid_by_name
//       FROM fee_payments fp
//       LEFT JOIN users u ON u.id = fp.paid_by
//       WHERE fp.fee_id = $1
//       ORDER BY fp.created_at DESC
//       `,
//       [fee_id]
//     );

//     res.status(200).json({
//       fee: feeResult.rows[0],
//       payments: payments.rows,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


const pool = require("../config/db");
const { sendNotification } = require('../utils/sendNotification');

/* =====================================================
   CREATE OR UPDATE FEE
   fees table: id(UUID), student_id(UUID), term(TEXT),
   semester_id(UUID), total_due, amount_paid, status,
   class_id(UUID), due_date, notes, created_by(UUID)
   UNIQUE constraints: (student_id, term) and (student_id, term, semester_id)
===================================================== */
// exports.createOrUpdateFee = async (req, res) => {
//   try {
//     console.log("📥 createOrUpdateFee body:", req.body);

//     const { student_id, class_id, semester_id, total_due, due_date, notes } = req.body;
//     const created_by = req.user.id;

//     // --- Validation ---
//     const errors = [];
//     if (!student_id) errors.push("student_id");
//     if (!semester_id) errors.push("semester_id");
//     if (!total_due) errors.push("total_due");
//     if (errors.length > 0) {
//       return res.status(400).json({
//         message: `Missing required fields: ${errors.join(", ")}`,
//       });
//     }

//     // semester_id is a UUID string — do NOT cast to Number
//     // Fetch semester name to use as term (text column)
//     const semRow = await pool.query(
//       `SELECT id, name FROM semesters WHERE id = $1`,
//       [semester_id]
//     );
//     if (semRow.rows.length === 0) {
//       return res.status(400).json({ message: `Semester not found for id: ${semester_id}` });
//     }
//     const termName = semRow.rows[0].name; // e.g. "Term 1 2024"

//     // Check for existing fee (unique on student_id + term + semester_id)
//     const existing = await pool.query(
//       `SELECT id FROM fees WHERE student_id = $1 AND semester_id = $2`,
//       [student_id, semester_id]
//     );

//     let result;

//     if (existing.rows.length > 0) {
//       // UPDATE existing
//       result = await pool.query(
//         `UPDATE fees
//          SET total_due    = $1,
//              class_id     = $2,
//              due_date     = COALESCE($3, due_date),
//              notes        = $4,
//              last_updated = NOW()
//          WHERE student_id = $5 AND semester_id = $6
//          RETURNING *`,
//         [
//           Number(total_due),
//           class_id || null,
//           due_date || null,
//           notes || null,
//           student_id,
//           semester_id,
//         ]
//       );
//     } else {
//       // INSERT new — term column uses the semester name
//       result = await pool.query(
//         `INSERT INTO fees
//            (student_id, class_id, semester_id, term, total_due, due_date, notes, created_by)
//          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
//          RETURNING *`,
//         [
//           student_id,
//           class_id || null,
//           semester_id,
//           termName,            // populate text `term` column from semester name
//           Number(total_due),
//           due_date || null,
//           notes || null,
//           created_by,
//         ]
//       );
//     }

//     return res.status(201).json({
//       message: "Fee record saved successfully",
//       fee: result.rows[0],
//     });

//   } catch (error) {
//     console.error("❌ Fee save error:", error);

//     // Unique constraint violation
//     if (error.code === "23505") {
//       return res.status(409).json({
//         message: "A fee record for this student and semester already exists.",
//       });
//     }

//     return res.status(500).json({ message: "Server error", detail: error.message });
//   }
// };


// exports.createOrUpdateFee = async (req, res) => {
//   try {
//     console.log("📥 createOrUpdateFee body:", req.body);

//     const { student_id, semester_id, total_due, due_date, notes } = req.body;
//     const created_by = req.user.id;

//     const errors = [];
//     if (!student_id) errors.push("student_id");
//     if (!semester_id) errors.push("semester_id");
//     if (!total_due) errors.push("total_due");
//     if (errors.length > 0) {
//       return res.status(400).json({ message: `Missing required fields: ${errors.join(", ")}` });
//     }

//     // Fetch semester name for the term column
//     const semRow = await pool.query(`SELECT id, name FROM semesters WHERE id = $1`, [semester_id]);
//     if (semRow.rows.length === 0) {
//       return res.status(400).json({ message: `Semester not found for id: ${semester_id}` });
//     }
//     const termName = semRow.rows[0].name;

//     // ✅ Fetch student's actual class_id from DB — don't trust frontend which sends null
//     const studentRow = await pool.query(`SELECT class_id FROM students WHERE id = $1`, [student_id]);
//     if (studentRow.rows.length === 0) {
//       return res.status(400).json({ message: `Student not found` });
//     }
//     const actualClassId = studentRow.rows[0].class_id || null; // real class from DB

//     // Check for existing fee
//     const existing = await pool.query(
//       `SELECT id FROM fees WHERE student_id = $1 AND semester_id = $2`,
//       [student_id, semester_id]
//     );

//     let result;

//     if (existing.rows.length > 0) {
//       result = await pool.query(
//         `UPDATE fees
//          SET total_due    = $1,
//              class_id     = $2,
//              due_date     = COALESCE($3, due_date),
//              notes        = $4,
//              last_updated = NOW()
//          WHERE student_id = $5 AND semester_id = $6
//          RETURNING *`,
//         [Number(total_due), actualClassId, due_date || null, notes || null, student_id, semester_id]
//       );
//     } else {
//       result = await pool.query(
//         `INSERT INTO fees
//            (student_id, class_id, semester_id, term, total_due, due_date, notes, created_by)
//          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
//          RETURNING *`,
//         [student_id, actualClassId, semester_id, termName, Number(total_due), due_date || null, notes || null, created_by]
//       );
//     }

//     return res.status(201).json({ message: "Fee record saved successfully", fee: result.rows[0] });

//   } catch (error) {
//     console.error("❌ Fee save error:", error);
//     if (error.code === "23505") {
//       return res.status(409).json({ message: "A fee record for this student and semester already exists." });
//     }
//     return res.status(500).json({ message: "Server error", detail: error.message });
//   }
// };




exports.createOrUpdateFee = async (req, res) => {
  try {
    console.log("📥 createOrUpdateFee body:", req.body);

    const { student_id, class_id: frontendClassId, semester_id, total_due, due_date, notes } = req.body;
    const created_by = req.user.id;

    if (!student_id || !semester_id || !total_due) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Get semester name
    const semRow = await pool.query(`SELECT name FROM semesters WHERE id = $1`, [semester_id]);
    if (semRow.rows.length === 0) {
      return res.status(400).json({ message: "Semester not found" });
    }
    const termName = semRow.rows[0].name;

    // === Get correct class_id from class_roster (Source of Truth) ===
    let classIdToUse = frontendClassId;

    if (!classIdToUse) {
      const rosterResult = await pool.query(`
        SELECT class_id 
        FROM class_roster 
        WHERE student_id = $1 
          AND left_date IS NULL 
        LIMIT 1
      `, [student_id]);

      classIdToUse = rosterResult.rows[0]?.class_id || null;
    }

    console.log(`🔍 Using class_id from roster: ${classIdToUse || 'NULL'} for student ${student_id}`);

    // Check if fee already exists
    const existing = await pool.query(
      `SELECT id FROM fees WHERE student_id = $1 AND semester_id = $2`,
      [student_id, semester_id]
    );

    let result;
    if (existing.rows.length > 0) {
      result = await pool.query(
        `UPDATE fees 
         SET total_due = $1, 
             class_id = $2, 
             due_date = COALESCE($3, due_date),
             notes = $4, 
             last_updated = NOW()
         WHERE student_id = $5 AND semester_id = $6 
         RETURNING *`,
        [Number(total_due), classIdToUse, due_date || null, notes || null, student_id, semester_id]
      );
    } else {
      result = await pool.query(
        `INSERT INTO fees 
           (student_id, class_id, semester_id, term, total_due, due_date, notes, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [student_id, classIdToUse, semester_id, termName, Number(total_due), due_date || null, notes || null, created_by]
      );
    }

    return res.status(201).json({
      message: "Fee record saved successfully",
      fee: result.rows[0]
    });

  } catch (error) {
    console.error("❌ Fee save error:", error);
    if (error.code === "23505") {
      return res.status(409).json({ message: "Fee already exists for this student and semester" });
    }
    return res.status(500).json({ message: "Server error", detail: error.message });
  }
};

/* =====================================================
   RECORD PAYMENT
===================================================== */
exports.recordPayment = async (req, res) => {
  try {
    const { fee_id, amount, metadata } = req.body;
    const paidBy = req.user.id;

    if (!fee_id || !amount) {
      return res.status(400).json({ message: "fee_id and amount are required" });
    }
    if (Number(amount) <= 0) {
      return res.status(400).json({ message: "Amount must be greater than zero" });
    }

    const feeResult = await pool.query(`SELECT * FROM fees WHERE id = $1`, [fee_id]);
    if (feeResult.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    const fee = feeResult.rows[0];
    const newPaid = Number(fee.amount_paid || 0) + Number(amount);
    const outstanding = Number(fee.total_due || 0) - newPaid;

    let status = "pending";
    if (outstanding <= 0) status = "paid";
    else if (newPaid > 0) status = "partial";

    await pool.query(
      `INSERT INTO fee_payments (fee_id, amount, paid_by, metadata)
       VALUES ($1, $2, $3, $4)`,
      [fee_id, amount, paidBy, metadata || {}]
    );

    const updated = await pool.query(
      `UPDATE fees
       SET amount_paid = $1, status = $2, last_updated = NOW()
       WHERE id = $3
       RETURNING *`,
      [newPaid, status, fee_id]
    );

    const studentResult = await pool.query(
      `SELECT parent_id FROM students WHERE id = $1`,
      [fee.student_id]
    );
    const parentId = studentResult.rows[0]?.parent_id;

    if (parentId) {
      await sendNotification({
        title: outstanding > 0 ? "Fee Reminder" : "Payment Received",
        message: outstanding > 0
          ? `Outstanding: GHS ${outstanding.toFixed(2)}`
          : `Payment of GHS ${amount} received.`,
        type: "fee",
        target_user_id: parentId,
        created_by: paidBy,
        priority: outstanding > 0 ? "normal" : "low",
        metadata: { fee_id, amount, term: fee.term },
      });
    }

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


/* =====================================================
   GET ALL FEES (admin table)
===================================================== */
// exports.getAllFees = async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT
//         f.id,
//         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//         COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,
//         f.term,
//         f.semester_id,
//         f.total_due,
//         f.amount_paid,
//         (f.total_due - f.amount_paid) AS outstanding_balance,
//         CASE
//           WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
//           ELSE 0
//         END AS credit,
//         f.status,
//         f.last_updated
//       FROM fees f
//       JOIN students s ON s.id = f.student_id
//       LEFT JOIN classes c ON c.id = f.class_id
//       LEFT JOIN classes s_class ON s_class.id = s.class_id
//       ORDER BY s.first_name ASC
//     `);
//     res.status(200).json(result.rows);
//   } catch (err) {
//     console.error("❌ getAllFees error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// exports.getAllFees = async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT
//         f.id,
//         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
//         COALESCE(c.name, s_class.name, 'No Class Assigned') AS class_name,
//         f.term,
//         f.semester_id,
//         f.total_due,
//         f.amount_paid,
//         (f.total_due - f.amount_paid) AS outstanding_balance,
//         CASE
//           WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due)
//           ELSE 0
//         END AS credit,
//         f.status,
//         f.last_updated
//       FROM fees f
//       JOIN students s ON s.id = f.student_id
//       LEFT JOIN classes c ON c.id = f.class_id          -- fee's own class_id
//       LEFT JOIN classes s_class ON s_class.id = s.class_id  -- student's current class (fallback)
//       ORDER BY s.first_name ASC
//     `);
//     res.status(200).json(result.rows);
//   } catch (err) {
//     console.error("❌ getAllFees error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

/* =====================================================
   GET PARENT FEE SUMMARY
===================================================== */
exports.getParentFeeSummary = async (req, res) => {
  try {
    const { student_id } = req.params;
    const { semesterId } = req.query;

    let query = `
      SELECT
        f.id, f.term, f.total_due, f.amount_paid, f.due_date,
        (f.total_due - f.amount_paid) AS outstanding_balance,
        CASE WHEN f.amount_paid > f.total_due THEN (f.amount_paid - f.total_due) ELSE 0 END AS credit,
        f.status, f.last_updated, f.semester_id, f.class_id, f.notes, f.created_by,
        (s.first_name || ' ' || s.last_name) AS student_name,
        c.name AS class_name
      FROM fees f
      JOIN students s ON f.student_id = s.id
      LEFT JOIN classes c ON f.class_id = c.id
      WHERE f.student_id = $1
    `;
    const params = [student_id];

    if (semesterId) {
      params.push(semesterId);
      query += ` AND f.semester_id = $${params.length}`;
    }

    query += ` ORDER BY f.last_updated DESC`;
    const { rows } = await pool.query(query, params);
    return res.status(200).json(rows);

  } catch (error) {
    console.error("❌ Parent fee error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   GET CLASS FEE SUMMARY
===================================================== */
exports.getClassFeeSummary = async (req, res) => {
  try {
    const { class_id } = req.params;
    const { rows } = await pool.query(
      `SELECT
         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
         f.term, f.total_due, f.amount_paid,
         (f.total_due - f.amount_paid) AS outstanding_balance,
         f.status
       FROM fees f
       JOIN students s ON s.id = f.student_id
       WHERE f.class_id = $1
       ORDER BY s.first_name`,
      [class_id]
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error("❌ Class fee error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   DELETE FEE RECORD
===================================================== */
exports.deleteFee = async (req, res) => {
  try {
    const { fee_id } = req.params;

    const feeCheck = await pool.query(`SELECT id FROM fees WHERE id = $1`, [fee_id]);
    if (feeCheck.rows.length === 0) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    await pool.query(`DELETE FROM fee_payments WHERE fee_id = $1`, [fee_id]);
    const result = await pool.query(
      `DELETE FROM fees WHERE id = $1 RETURNING id, student_id, term`,
      [fee_id]
    );

    res.status(200).json({
      message: "Fee record deleted successfully",
      deleted: result.rows[0],
    });
  } catch (error) {
    console.error("❌ Delete fee error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};





exports.getAllFees = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        f.id,
        CONCAT(s.first_name, ' ', s.last_name) AS student_name,
        COALESCE(cr_class.name, f_class.name, 'No Class Assigned') AS class_name,
        f.term,
        f.semester_id,
        f.total_due,
        f.amount_paid,
        (f.total_due - COALESCE(f.amount_paid, 0)) AS outstanding_balance,
        CASE
          WHEN COALESCE(f.amount_paid, 0) > f.total_due 
          THEN (COALESCE(f.amount_paid, 0) - f.total_due)
          ELSE 0
        END AS credit,
        f.status,
        f.last_updated
      FROM fees f
      JOIN students s ON s.id = f.student_id
      LEFT JOIN class_roster cr ON cr.student_id = f.student_id AND cr.left_date IS NULL
      LEFT JOIN classes cr_class ON cr_class.id = cr.class_id
      LEFT JOIN classes f_class ON f_class.id = f.class_id
      ORDER BY s.first_name ASC
    `);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("❌ getAllFees error:", err);
    res.status(500).json({ message: "Server error" });
  }
};



/* =====================================================
   GET STUDENT FEES
===================================================== */
exports.getStudentFees = async (req, res) => {
  try {
    const { id: studentId } = req.params;
    const { rows } = await pool.query(
      `SELECT
         f.id,
         CONCAT(s.first_name, ' ', s.last_name) AS student_name,
         COALESCE(c.name, 'No Class Assigned') AS class_name,
         f.term, f.total_due, f.amount_paid,
         (COALESCE(f.total_due,0) - COALESCE(f.amount_paid,0)) AS outstanding_balance,
         CASE
           WHEN COALESCE(f.amount_paid,0) > COALESCE(f.total_due,0)
           THEN (COALESCE(f.amount_paid,0) - COALESCE(f.total_due,0))
           ELSE 0
         END AS credit,
         f.status, f.due_date, f.last_updated
       FROM fees f
       JOIN students s ON s.id = f.student_id
       LEFT JOIN classes c ON c.id = f.class_id
       WHERE f.student_id = $1`,
      [studentId]
    );
    res.status(200).json({ fees: rows });
  } catch (error) {
    console.error("❌ Get student fees error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   GET FEE DETAILS
===================================================== */
exports.getFeeDetails = async (req, res) => {
  try {
    const { fee_id } = req.params;

    const feeResult = await pool.query(
      `SELECT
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
       WHERE f.id = $1`,
      [fee_id]
    );

    if (feeResult.rows.length === 0) {
      return res.status(404).json({ message: "Fee not found" });
    }

    const payments = await pool.query(
      `SELECT
         fp.id, fp.amount, fp.metadata, fp.created_at,
         CONCAT(u.first_name, ' ', u.last_name) AS paid_by_name
       FROM fee_payments fp
       LEFT JOIN users u ON u.id = fp.paid_by
       WHERE fp.fee_id = $1
       ORDER BY fp.created_at DESC`,
      [fee_id]
    );

    res.status(200).json({ fee: feeResult.rows[0], payments: payments.rows });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};