// // controllers/adminController.js
// const pool = require('../config/db');

// exports.addToWhitelist = async (req, res) => {
//   const { email, role } = req.body;

//   try {
//     // check if already exists
//     const check = await pool.query('SELECT * FROM whitelist WHERE LOWER(email)=LOWER($1)', [email]);
//     if (check.rows.length > 0) {
//       return res.status(400).json({ message: 'Email already whitelisted' });
//     }

//     await pool.query(
//       'INSERT INTO whitelist (email, role) VALUES ($1, $2)',
//       [email, role]
//     );

//     res.status(201).json({ message: 'Email successfully added to whitelist' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Failed to add email to whitelist' });
//   }
// };



// exports.getWhitelist = async (req, res) => {
//   try {
//    const result = await pool.query('SELECT * FROM whitelist ORDER BY created_at DESC');
//     res.json(result.rows);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Failed to fetch whitelist' });
//   }
// };

// //deleting email from whitelist

// // exports.deleteFromWhitelist = async (req, res) => {
// //   const { email } = req.params;
// //    console.log("Email to delete:", email);
// //   try {
// //     // Delete email (case-insensitive)
// //     const result = await pool.query(
// //       'DELETE FROM whitelist WHERE LOWER(email) = LOWER($1) RETURNING *',
// //       [email]
// //     );

// //     if (result.rowCount === 0) {
// //       return res.status(404).json({ message: 'Email not found in whitelist' });
// //     }

// //     res.json({ message: 'Email removed from whitelist successfully' });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: 'Failed to delete email from whitelist' });
// //   }
// // };

// exports.deleteFromWhitelist = async (req, res) => {
//   const { email } = req.params;

//   // Define your root admin (You can store this in ENV later)
//   const ROOT_ADMIN_EMAIL = "edwardkoranteng2002@gmail.com";

//   try {
//     // Fetch the user being deleted
//     const target = await pool.query(
//       "SELECT * FROM whitelist WHERE LOWER(email) = LOWER($1)",
//       [email]
//     );

//     if (target.rows.length === 0) {
//       return res.status(404).json({ message: "Email not found in whitelist" });
//     }

//     const targetUser = target.rows[0];

//     // 🛑 Prevent deleting ROOT ADMIN — nobody can delete him
//     if (targetUser.email.toLowerCase() === ROOT_ADMIN_EMAIL.toLowerCase()) {
//       return res.status(403).json({ message: "You cannot delete the root admin." });
//     }

//     // 🛑 Prevent normal admins from deleting any admin
//     // Only root admin can delete admins
//     if (
//       targetUser.role === "admin" &&
//       req.user.email.toLowerCase() !== ROOT_ADMIN_EMAIL.toLowerCase()
//     ) {
//       return res.status(403).json({ message: "Only the root admin can delete an admin." });
//     }

//     // 🛑 Prevent any admin from deleting himself (optional but recommended)
//     if (req.user.email.toLowerCase() === email.toLowerCase()) {
//       return res.status(400).json({ message: "You cannot remove yourself from the whitelist." });
//     }

//     // Delete user
//     await pool.query(
//       "DELETE FROM whitelist WHERE LOWER(email) = LOWER($1)",
//       [email]
//     );

//     res.json({ message: "Email removed from whitelist successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to delete email from whitelist" });
//   }
// };






// controllers/adminController.js
const pool = require('../config/db');

// ADD EMAIL TO WHITELIST
exports.addToWhitelist = async (req, res) => {
  const { email, role } = req.body;

  try {
    // Check if email already exists in whitelist
    const check = await pool.query(
      'SELECT * FROM whitelist WHERE LOWER(email) = LOWER($1)',
      [email]
    );

    if (check.rows.length > 0) {
      return res.status(400).json({ message: 'Email already whitelisted' });
    }

    // Insert new whitelist entry
    await pool.query(
      'INSERT INTO whitelist (email, role) VALUES ($1, $2)',
      [email, role]
    );

    res.status(201).json({ message: 'Email successfully added to whitelist' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add email to whitelist' });
  }
};



// GET ALL WHITELIST ENTRIES
exports.getWhitelist = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM whitelist ORDER BY created_at DESC'
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch whitelist' });
  }
};



// DELETE FROM WHITELIST (WITH JWT COOKIE AUTH)
exports.deleteFromWhitelist = async (req, res) => {
  const { email } = req.params;

  // Root admin (store in .env for production)
  const ROOT_ADMIN_EMAIL = "edwardkoranteng2002@gmail.com";

  try {
    // Fetch the email being deleted
    const target = await pool.query(
      "SELECT * FROM whitelist WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (target.rows.length === 0) {
      return res.status(404).json({ message: "Email not found in whitelist" });
    }

    const targetUser = target.rows[0];

    // 🛑 Prevent deleting ROOT ADMIN
    if (targetUser.email.toLowerCase() === ROOT_ADMIN_EMAIL.toLowerCase()) {
      return res.status(403).json({ message: "You cannot delete the root admin." });
    }

    // 🛑 Only root admin can delete other admins
    if (
      targetUser.role === "admin" &&
      req.user.email.toLowerCase() !== ROOT_ADMIN_EMAIL.toLowerCase()
    ) {
      return res.status(403).json({ message: "Only the root admin can delete another admin." });
    }

    // 🛑 Prevent self-delete
    if (req.user.email.toLowerCase() === email.toLowerCase()) {
      return res.status(400).json({ message: "You cannot remove yourself." });
    }

    // DELETE ENTRY
    await pool.query(
      "DELETE FROM whitelist WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    res.json({ message: "Email removed from whitelist successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete email from whitelist" });
  }
};

