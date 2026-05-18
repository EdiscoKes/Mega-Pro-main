// // const crypto = require("crypto");
// // const pool = require("./config/db");

// // exports.forgotPassword = async (req, res) => {
// //   try {
// //     const { email } = req.body;

// //     const userResult = await pool.query(
// //       `SELECT * FROM users WHERE email = $1`,
// //       [email]
// //     );

// //     if (userResult.rows.length === 0) {
// //       return res.status(404).json({ message: "User not found" });
// //     }

// //     const user = userResult.rows[0];

// //     // 1. Generate token
// //     const token = crypto.randomBytes(32).toString("hex");

// //     // 2. Set expiry (1 hour)
// //     const expiry = new Date(Date.now() + 60 * 60 * 1000);

// //     // 3. Save in DB
// //     await pool.query(
// //       `UPDATE users SET reset_token = $1, reset_token_expiry = $2 WHERE id = $3`,
// //       [token, expiry, user.id]
// //     );

// //     // 4. Send email link (we will wire email later)
// //     const resetLink = `http://localhost:3000/api/auth/reset-password?token=${token}`;

// //     console.log("RESET LINK:", resetLink);

// //     return res.json({
// //       message: "Password reset link sent",
// //       resetLink, // remove in production
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };




// const crypto = require("crypto");
// const pool = require("./config/db");
// const { sendEmail } = require("./utils/emailservice");

// exports.forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     const userResult = await pool.query(
//       "SELECT * FROM users WHERE email = $1",
//       [email]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const user = userResult.rows[0];

//     // Generate token
//     const token = crypto.randomBytes(32).toString("hex");

//     // Hash token BEFORE saving (IMPORTANT FIX)
//     const hashedToken = crypto
//       .createHash("sha256")
//       .update(token)
//       .digest("hex");

//     const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

//     await pool.query(
//       `UPDATE users 
//        SET reset_token = $1,
//            reset_token_expiry = $2
//        WHERE id = $3`,
//       [hashedToken, expiry, user.id]
//     );

//     const resetLink = `http://localhost:3000/reset-password/${token}`;

//     await sendEmail(
//       user.email,
//       "Password Reset Request",
//       `
//         <h2>Password Reset</h2>
//         <p>Click below to reset your password:</p>
//         <a href="${resetLink}" style="padding:10px;background:#3498db;color:white;text-decoration:none;">
//           Reset Password
//         </a>
//         <p>This link expires in 1 hour.</p>
//       `
//     );

//     res.json({ message: "Reset email sent" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };



const pool = require("./config/db");
const { generateOTP } = require("./utils/otp");
const { sendEmail } = require("./utils/emailservice");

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

    // 🔐 Generate OTP
    const otp = generateOTP();
    const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await pool.query(
      `UPDATE users SET otp_code = $1, otp_expiry = $2 WHERE id = $3`,
      [otp, expiry, user.id]
    );

    await sendEmail(
      user.email,
      "Your OTP Code",
      `
        <div style="font-family:Arial">
          <h2>Password Reset OTP</h2>
          <p>Your OTP code is:</p>
          <h1 style="letter-spacing:5px">${otp}</h1>
          <p>This code expires in 10 minutes.</p>
        </div>
      `
    );

    res.json({ message: "OTP sent to email" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};