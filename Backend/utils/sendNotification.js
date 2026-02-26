// // utils/sendNotification.js
// const pool = require('../config/db');

// const sendNotification = async ({
//   title,
//   message,
//   type = 'announcement',
//   target_role = null,       // 'all', 'parent', 'teacher' or null
//   target_user_id = null,    // specific parent's user ID
//   created_by = null,
//   priority = 'normal',
//   metadata = {}
// }) => {
//   try {
//     await pool.query(
//       `INSERT INTO notifications 
//        (title, message, type, target_role, target_user_id, created_by, priority, metadata)
//        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
//       [title, message, type, target_role, target_user_id, created_by, priority, metadata]
//     );
//     console.log(`[NOTIFICATION] Sent: ${title}`);
//   } catch (err) {
//     console.error("Notification failed:", err.message);
//     // Never crash the main action — just log
//   }
// };

// module.exports = sendNotification;





// utils/sendNotification.js
import pool from '../config/db.js';

export const sendNotification = async ({
  title,
  message,
  type = 'announcement',
  target_role = null,       // 'all', 'parent', 'teacher' or null
  target_user_id = null,    // specific parent's user ID
  created_by = null,
  priority = 'normal',
  metadata = {}
}) => {
  try {
    await pool.query(
      `INSERT INTO notifications 
       (title, message, type, target_role, target_user_id, created_by, priority, metadata)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [title, message, type, target_role, target_user_id, created_by, priority, metadata]
    );
    console.log(`[NOTIFICATION] Sent: ${title}`);
  } catch (err) {
    console.error("Notification failed:", err.message);
    // Never crash the main action – just log
  }
};