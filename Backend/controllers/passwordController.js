const crypto = require("crypto");
const pool = require("../config/db");
const { sendEmail } = require("../services/emailService");

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = userResult.rows[0];

    // Generate token
    const token = crypto.randomBytes(32).toString("hex");

    // Hash token BEFORE saving (IMPORTANT FIX)
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await pool.query(
      `UPDATE users 
       SET reset_token = $1,
           reset_token_expiry = $2
       WHERE id = $3`,
      [hashedToken, expiry, user.id]
    );

    const resetLink = `http://localhost:3000/reset-password/${token}`;

    await sendEmail(
      user.email,
      "Password Reset Request",
      `
        <h2>Password Reset</h2>
        <p>Click below to reset your password:</p>
        <a href="${resetLink}" style="padding:10px;background:#3498db;color:white;text-decoration:none;">
          Reset Password
        </a>
        <p>This link expires in 1 hour.</p>
      `
    );

    res.json({ message: "Reset email sent" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};