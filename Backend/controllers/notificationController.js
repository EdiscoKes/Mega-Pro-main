


// controllers/notificationController.js
const pool = require('../config/db');
const { sendEmail } = require("../utils/emailservice");
const { sendPushNotification } = require("../utils/pushService");
// ../services/emailService



// controllers/notificationController.js ans added the eamil notification function to it 

// exports.createNotification = async (req, res) => {
//   try {
//     if (req.user.role !== 'admin') {
//       return res.status(403).json({ message: "Only administrators can create notifications" });
//     }

//     const createdBy = req.user.id;
//     let { 
//       title, 
//       message, 
//       type = 'announcement',
//       target_role = 'all',
//       target_user_id = null,       // default to null
//       priority = 'normal'
//     } = req.body;

//     // Fix: If frontend sends empty string for target_user_id, treat as null
//     if (target_user_id === '') {
//       target_user_id = null;
//     }

//     if (!title || !message) {
//       return res.status(400).json({ message: "Title and message are required" });
//     }

//     // Optional: Validate UUID if provided
//     if (target_user_id && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(target_user_id)) {
//       return res.status(400).json({ message: "Invalid target_user_id format (must be valid UUID)" });
//     }

//     const result = await pool.query(
//       `INSERT INTO notifications 
//        (title, message, type, target_role, target_user_id, created_by, priority)
//        VALUES ($1, $2, $3, $4, $5, $6, $7)
//        RETURNING id, title, message, type, target_role, target_user_id, created_by, priority, created_at`,
//       [title, message, type, target_role, target_user_id, createdBy, priority]
//     );

//     res.status(201).json({
//       message: "Notification created successfully",
//       notification: result.rows[0]
//     });
//   } catch (err) {
//     console.error("Create notification error:", err);
//     res.status(500).json({ message: err.message || "Server error" });
//   }
// };

// exports.createNotification = async (req, res) => {
//   try {
//     if (req.user.role !== 'admin') {
//       return res.status(403).json({ message: "Only administrators can create notifications" });
//     }

//     const createdBy = req.user.id;

//     let { 
//       title, 
//       message, 
//       type = 'announcement',
//       target_role = 'all',
//       target_user_id = null,
//       priority = 'normal'
//     } = req.body;

//     if (target_user_id === '') {
//       target_user_id = null;
//     }

//     if (!title || !message) {
//       return res.status(400).json({ message: "Title and message are required" });
//     }

//     // 1️⃣ Save notification first
//     const result = await pool.query(
//       `INSERT INTO notifications 
//        (title, message, type, target_role, target_user_id, created_by, priority)
//        VALUES ($1, $2, $3, $4, $5, $6, $7)
//        RETURNING *`,
//       [title, message, type, target_role, target_user_id, createdBy, priority]
//     );

//     const notification = result.rows[0];

//     // 2️⃣ Get target users
//     let usersQuery;
//     let usersParams;

//     if (target_user_id) {
//       usersQuery = `SELECT id, email FROM users WHERE id = $1`;
//       usersParams = [target_user_id];
//     } else if (target_role !== 'all') {
//       usersQuery = `SELECT id, email FROM users WHERE role = $1`;
//       usersParams = [target_role];
//     } else {
//       usersQuery = `SELECT id, email FROM users`;
//       usersParams = [];
//     }

//     const usersResult = await pool.query(usersQuery, usersParams);

//     // 3️⃣ Send emails (non-blocking)
//     const emailPromises = usersResult.rows.map(user =>
//       sendEmail(
//         user.email,
//         title,
//         `
//         <h2>${title}</h2>
//         <p>${message}</p>
//         <hr/>
//         <small>This is an automated notification.</small>
//         `
//       ).catch(err => {
//         console.error("Email failed for:", user.email, err.message);
//       })
//     );

//     // Fire emails in parallel (better performance)
//     await Promise.all(emailPromises);

//     res.status(201).json({
//       message: "Notification created and emails sent successfully",
//       notification
//     });

//   } catch (err) {
//     console.error("Create notification error:", err);
//     res.status(500).json({ message: err.message || "Server error" });
//   }
// };


// exports.createNotification = async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ message: "Only administrators can create notifications" });
//     }

//     const createdBy = req.user.id;

//     let {
//       title,
//       message,
//       type = "announcement",
//       target_role = "all",
//       target_user_id = null,
//       priority = "normal",
//     } = req.body;

//     if (target_user_id === "") {
//       target_user_id = null;
//     }

//     if (!title || !message) {
//       return res.status(400).json({ message: "Title and message are required" });
//     }

//     // 1️⃣ Save notification
//     const result = await pool.query(
//       `INSERT INTO notifications 
//        (title, message, type, target_role, target_user_id, created_by, priority)
//        VALUES ($1, $2, $3, $4, $5, $6, $7)
//        RETURNING *`,
//       [title, message, type, target_role, target_user_id, createdBy, priority]
//     );

//     const notification = result.rows[0];

//     // 2️⃣ Get target users
//     let usersQuery;
//     let usersParams;

//     if (target_user_id) {
//       usersQuery = `SELECT id, email FROM users WHERE id = $1`;
//       usersParams = [target_user_id];
//     } else if (target_role !== "all") {
//       usersQuery = `SELECT id, email FROM users WHERE role = $1`;
//       usersParams = [target_role];
//     } else {
//       usersQuery = `SELECT id, email FROM users`;
//       usersParams = [];
//     }

//     const usersResult = await pool.query(usersQuery, usersParams);
//     const users = usersResult.rows;

//     // 3️⃣ Send Emails (parallel)
//     const emailPromises = users.map((user) =>
//       sendEmail(
//         user.email,
//         title,
//         `
//         <h2>${title}</h2>
//         <p>${message}</p>
//         <hr/>
//         <small>This is an automated notification.</small>
//         `
//       ).catch((err) => {
//         console.error("Email failed for:", user.email, err.message);
//       })
//     );

//     // 4️⃣ Get FCM tokens from DB
//     const userIds = users.map((u) => u.id);

//     const tokensResult = await pool.query(
//       `SELECT fcm_token FROM user_devices WHERE user_id = ANY($1::int[])`,
//       [userIds]
//     );

//     const tokens = tokensResult.rows.map((row) => row.fcm_token);

//     // 5️⃣ Send Push Notifications
//     await sendPushNotification(tokens, title, message);

//     // 6️⃣ Wait for emails
//     await Promise.all(emailPromises);

//     res.status(201).json({
//       message: "Notification created, emails & push notifications sent",
//       notification,
//     });

//   } catch (err) {
//     console.error("Create notification error:", err);
//     res.status(500).json({ message: err.message || "Server error" });
//   }
// };


// controllers/notificationController.js

exports.createNotification = async (req, res) => {
  try {

    // ✅ Only admins can create notifications
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only administrators can create notifications"
      });
    }

    const createdBy = req.user.id;

    let {
      title,
      message,
      type = "announcement",
      target_role = "all",
      target_user_id = null,
      priority = "normal"
    } = req.body;

    // ✅ Handle empty user selection from frontend
    if (target_user_id === "") {
      target_user_id = null;
    }

    // ✅ Validation
    if (!title || !message) {
      return res.status(400).json({
        message: "Title and message are required"
      });
    }

    // =====================================================
    // ✅ 1. Save Notification to Database
    // =====================================================

    const result = await pool.query(
      `
      INSERT INTO notifications 
      (title, message, type, target_role, target_user_id, created_by, priority)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `,
      [title, message, type, target_role, target_user_id, createdBy, priority]
    );

    const notification = result.rows[0];

    // =====================================================
    // ✅ 2. Get Target Users
    // =====================================================

    let usersQuery;
    let usersParams = [];

    if (target_user_id) {
      usersQuery = `
        SELECT id, email 
        FROM users 
        WHERE id = $1
      `;
      usersParams = [target_user_id];

    } else if (target_role !== "all") {
      usersQuery = `
        SELECT id, email 
        FROM users 
        WHERE role = $1
      `;
      usersParams = [target_role];

    } else {
      usersQuery = `
        SELECT id, email 
        FROM users
      `;
    }

    const usersResult = await pool.query(usersQuery, usersParams);
    const users = usersResult.rows;

    // =====================================================
    // ✅ If no users found
    // =====================================================

    if (!users.length) {
      return res.status(200).json({
        message: "Notification saved but no users were targeted",
        notification
      });
    }

    // =====================================================
    // ✅ 3. Send Emails (Brevo)
    // =====================================================

    const emailPromises = users.map(user =>
      sendEmail(
        user.email,
        title,
        `
        <h2>${title}</h2>
        <p>${message}</p>
        <hr/>
        <small>This is an automated notification</small>
        `
      ).catch(err => {
        console.error("Email failed:", user.email, err.message);
      })
    );

    // =====================================================
    // ✅ 4. Get Push Tokens (IMPORTANT FIX ⭐ UUID SAFE)
    // =====================================================

    // const userIds = users.map(u => u.id);

    // const tokensResult = await pool.query(
    //   `
    //   SELECT fcm_token 
    //   FROM user_devices 
    //   WHERE user_id = ANY($1)
    //   `,
    //   [userIds]
    // );

    // const tokens = tokensResult.rows.map(r => r.fcm_token);

    // // =====================================================
    // // ✅ 5. Send Push Notifications (Firebase)
    // // =====================================================

    // if (tokens.length > 0) {
    //   await sendPushNotification(tokens, title, message);
    // }
    /////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////here 
    // =====================================================
// ✅ Get User IDs
// =====================================================

const userIds = users.map(u => u.id);

// =====================================================
// ✅ Get Push Tokens (UUID SAFE)
// =====================================================

const tokensResult = await pool.query(
  `
  SELECT DISTINCT fcm_token
  FROM user_devices
  WHERE user_id = ANY($1)
  `,
  [userIds]
);

// Remove duplicate tokens
const tokens = [...new Set(
  tokensResult.rows.map(r => r.fcm_token)
)];

// =====================================================
// ✅ Send Push Notifications
// =====================================================

if (tokens.length === 0) {
  console.log("No push tokens found");
} else {
  await sendPushNotification(tokens, title, message);
}

    // =====================================================
    // ✅ 6. Wait for Emails
    // =====================================================

    await Promise.all(emailPromises);

    res.status(201).json({
      message: "Notification sent successfully",
      notification
    });

  } catch (err) {
    console.error("Create notification error:", err);

    res.status(500).json({
      message: err.message || "Server error"
    });
  }
};





exports.getNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    const result = await pool.query(
      `
      SELECT n.id, n.title, n.message, n.type, n.target_role, n.target_user_id, 
             n.priority, n.created_at, n.is_read, n.created_by,
             COALESCE(uns.is_read, FALSE) AS user_read,
             COALESCE(uns.is_deleted, FALSE) AS user_deleted
      FROM notifications n
      LEFT JOIN user_notification_status uns 
        ON uns.notification_id = n.id AND uns.user_id = $1
      WHERE 
        -- User is targeted
        (n.target_user_id = $1 OR n.target_role = $2 OR n.target_role = 'all')
        -- Not deleted by this user
        AND COALESCE(uns.is_deleted, FALSE) = FALSE
      ORDER BY n.created_at DESC
      `,
      [userId, userRole]
    );

    res.json({
      notifications: result.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



// 3. Mark Notification as Read
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const result = await pool.query(
      `UPDATE notifications SET is_read = TRUE 
       WHERE id = $1 AND (target_user_id = $2 OR target_role = 'all' OR target_role = $3)
       RETURNING *`,
      [id, userId, req.user.role]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Notification not found or not accessible" });
    }

    res.status(200).json({ message: "Notification marked as read", notification: result.rows[0] });
  } catch (err) {
    console.error("Mark as read error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 4. Delete Notification – ONLY ADMIN
exports.deleteNotification = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: "Only administrators can delete notifications" });
    }

    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM notifications WHERE id = $1 RETURNING id`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({ message: "Notification deleted successfully" });
  } catch (err) {
    console.error("Delete notification error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 5. Update Notification – ONLY ADMIN
exports.updateNotification = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: "Only administrators can update notifications" });
    }

    const { id } = req.params;
    const { title, message, target_role, target_user_id, priority } = req.body;

    if (target_role && target_user_id) {
      return res.status(400).json({ message: "Choose either target_role or target_user_id, not both" });
    }

    const result = await pool.query(
      `UPDATE notifications
       SET title = COALESCE($1, title),
           message = COALESCE($2, message),
           target_role = COALESCE($3, target_role),
           target_user_id = COALESCE($4, target_user_id),
           priority = COALESCE($5, priority),
           updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
      [title, message, target_role, target_user_id, priority, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({
      message: "Notification updated successfully",
      notification: result.rows[0]
    });
  } catch (err) {
    console.error("Update notification error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// Get single notification by ID (admin only for now)
exports.getNotificationById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT id, title, message, target_role, target_user_id, priority, created_at, is_read, created_by
       FROM notifications
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({ notification: result.rows[0] });
  } catch (err) {
    console.error("Get single notification error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// Mark notification as deleted for current user (soft delete)
exports.softDeleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Upsert: if row exists → update, else insert
    await pool.query(
      `
      INSERT INTO user_notification_status (user_id, notification_id, is_deleted, deleted_at)
      VALUES ($1, $2, TRUE, NOW())
      ON CONFLICT (user_id, notification_id)
      DO UPDATE SET 
        is_deleted = TRUE,
        deleted_at = NOW(),
        updated_at = NOW()
      `,
      [userId, id]
    );

    res.json({ message: "Notification removed from your view" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};




// // controllers/notificationController.js
// exports.getUnreadCount = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const userRole = req.user.role;

//     const result = await pool.query(
//       `SELECT COUNT(*) AS unread
//        FROM notifications n
//        LEFT JOIN user_notification_status uns 
//          ON uns.notification_id = n.id AND uns.user_id = $1
//        WHERE 
//          (n.target_user_id = $1 OR n.target_role = $2 OR n.target_role = 'all')
//          AND COALESCE(uns.is_read, FALSE) = FALSE
//          AND COALESCE(uns.is_deleted, FALSE) = FALSE`,
//       [userId, userRole]
//     );

//     res.json({ unread: parseInt(result.rows[0].unread) });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };



// Get unread count for current user
exports.getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    const result = await pool.query(
      `
      SELECT COUNT(*) AS unread
      FROM notifications n
      LEFT JOIN user_notification_status uns 
        ON uns.notification_id = n.id AND uns.user_id = $1
      WHERE 
        (n.target_user_id = $1 OR n.target_role = $2 OR n.target_role = 'all')
        AND COALESCE(uns.is_read, FALSE) = FALSE
        AND COALESCE(uns.is_deleted, FALSE) = FALSE
      `,
      [userId, userRole]
    );

    res.json({ unread: parseInt(result.rows[0].unread) });
  } catch (err) {
    console.error("Unread count error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// smtp = xsmtpsib-6f8d6508d0e9ed481fa67027329e1c2be120c237ee11a14f595f4c77d918f872-le9TJARsHHNzqBN0
// apiKey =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
// MCP = eyJhcGlfa2V5IjoieGtleXNpYi02ZjhkNjUwOGQwZTllZDQ4MWZhNjcwMjczMjllMWMyYmUxMjBjMjM3ZWUxMWExNGY1OTVmNGM3N2Q5MThmODcyLURMUUt0Y0IxSUhYeERzZEcifQ==



exports.saveDeviceToken = async (req, res) => {
  try {
    const userId = req.user.id;
    const { token } = req.body;

    await pool.query(
      `INSERT INTO user_devices (user_id, fcm_token)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [userId, token]
    );

    res.json({ message: "Device token saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};