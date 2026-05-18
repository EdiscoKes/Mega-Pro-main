// const bcrypt = require("bcryptjs");

// exports.resetPassword = async (req, res) => {
//   try {
//     const { token, newPassword } = req.body;

//     const userResult = await pool.query(
//       `SELECT * FROM users WHERE reset_token = $1`,
//       [token]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(400).json({ message: "Invalid token" });
//     }

//     const user = userResult.rows[0];

//     // 1. Check expiry
//     if (new Date(user.reset_token_expiry) < new Date()) {
//       return res.status(400).json({ message: "Token expired" });
//     }

//     // 2. Hash password
//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     // 3. Update password + clear token
//     await pool.query(
//       `
//       UPDATE users 
//       SET password = $1,
//           reset_token = NULL,
//           reset_token_expiry = NULL
//       WHERE id = $2
//       `,
//       [hashedPassword, user.id]
//     );

//     return res.json({ message: "Password reset successful" });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };





const bcrypt = require("bcrypt");
const pool = require("./config/db");

exports.verifyOtpAndResetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const userResult = await pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = userResult.rows[0];

    // Validate OTP
    if (
      user.otp_code !== otp ||
      new Date(user.otp_expiry) < new Date()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query(
      `UPDATE users 
       SET password_hash = $1,
           otp_code = NULL,
           otp_expiry = NULL
       WHERE id = $2`,
      [hashedPassword, user.id]
    );

    res.json({ message: "Password reset successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};