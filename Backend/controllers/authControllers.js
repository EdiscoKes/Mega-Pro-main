

// // //authControllers
// // const jwt = require('jsonwebtoken');

// // // Login example (set cookie)
// // exports.login = (req, res) => {
// //   const { email, password } = req.body;

// //   // // TODO: Validate user with DB
// //   // const user = { id: 1, email }; // example user

// //   const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });

// //   // Send token as HttpOnly cookie
// //   res.cookie('token', token, {
// //     httpOnly: true,
// //     secure: false,      // true if using HTTPS
// //     sameSite: 'lax',    // 'none' if HTTPS + cross-site
// //     maxAge: 24 * 60 * 60 * 1000 // 1 day
// //   });

// //   res.json({ user });
// // };



// const jwt = require("jsonwebtoken");
// const pool = require("../config/db");
// const bcrypt = require("bcrypt");



// const { logEvent } = require("../utils/auditLog");

// exports.login = async (req, res) => {
//   try {
//     const { email, password_hash } = req.body;

//     const userResult = await pool.query(
//       "SELECT * FROM users WHERE email = $1",
//       [email]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     const user = userResult.rows[0];

//     const isMatch = await bcrypt.compare(password_hash, user.password);

//     if (!isMatch) {
//       await logEvent({
//         user_id: user.id,
//         action: "LOGIN_FAILED",
//         ip_address: req.ip,
//         device_info: req.headers["user-agent"],
//       });

//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { id: user.id, email: user.email, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     await logEvent({
//       user_id: user.id,
//       action: "LOGIN_SUCCESS",
//       ip_address: req.ip,
//       device_info: req.headers["user-agent"],
//     });

//     // res.cookie("token", token, {
//     //   httpOnly: true,
//     //   sameSite: "none",
//     //   maxAge: 24 * 60 * 60 * 1000,
//     // });
//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: true, // REQUIRED on HTTPS production
//       sameSite: "none", // REQUIRED for Vercel <-> Render
//       maxAge: 24 * 60 * 60 * 1000,
//       path: "/",
//     });


//     res.json({ user });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // Verify session using cookie
// exports.verifySession = async (req, res) => {
//   try {
//     const token = req.cookies?.token;

//     if (!token) {
//       return res.status(401).json({
//         valid: false,
//         message: "No token found",
//       });
//     }

//     // decode token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // get FULL user from database
//     const result = await pool.query(
//       `
//       SELECT
//         id,
//         first_name,
//         last_name,
//         email,
//         role,
//         profile_picture_url,
//         phone,
//         status
//       FROM users
//       WHERE id = $1
//       `,
//       [decoded.id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({
//         valid: false,
//         message: "User not found",
//       });
//     }

//     const user = result.rows[0];

//     res.json({
//       valid: true,
//       user,
//     });

//   } catch (err) {
//     console.error("Token verification failed:", err);

//     res.status(401).json({
//       valid: false,
//       message: "Invalid or expired token",
//     });
//   }
// };

// // Logout example
// // exports.logout = (req, res) => {
// //   res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
// //   res.json({ message: 'Logged out successfully' });
// // };

// // exports.logout = (req, res) => {
// //   // res.clearCookie("token", {
// //   //   httpOnly: true,
// //   //   sameSite: "lax",
// //   //   secure: process.env.NODE_ENV === "production",
// //   //   path: "/",
// //   // });
// //   res.cookie("token", token, {
// //     httpOnly: true,
// //     sameSite: "none",   // ✅ required for cross-site requests
// //     secure: true,       // ✅ required when sameSite is "none"
// //     // maxAge: 24 * 60 * 60 * 1000,
// //     path: "/",
// //   });
// //   req.session.destroy();
// //   return res.json({ message: "Logged out successfully" });
// // };

// exports.logout = (req, res) => {
//   res.clearCookie("token", {
//     httpOnly: true,
//     secure: true,
//     sameSite: "none",
//     path: "/",
//   });

//   res.json({
//     message: "Logged out successfully",
//   });
// };


const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const bcrypt = require("bcrypt");
const { logEvent } = require("../utils/auditLog");

// Helper to sanitize user object (remove sensitive data)
const sanitizeUser = (user) => {
  const {
    password_hash,
    reset_token,
    reset_token_expiry,
    otp_code,
    otp_expiry,
    ...safeUser
  } = user;
  return safeUser;
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email.toLowerCase()]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    // Check if user is active
    if (user.status !== "active") {
      return res.status(403).json({ message: "Account is inactive. Contact admin." });
    }




    // 🚨 ADD THIS CHECK
    if (user.status !== 'active') {
      return res.status(403).json({
        message: `Your account is ${user.status}. Contact admin.`
      });
    }
    // FIXED: Use password_hash instead of password
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      await logEvent({
        user_id: user.id,
        action: "LOGIN_FAILED",
        ip_address: req.ip,
        device_info: req.headers["user-agent"],
      });
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Update last login time
    await pool.query(
      "UPDATE users SET last_login = NOW() WHERE id = $1",
      [user.id]
    );

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    await logEvent({
      user_id: user.id,
      action: "LOGIN_SUCCESS",
      ip_address: req.ip,
      device_info: req.headers["user-agent"],
    });

    // Set secure cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,           // Must be true in production (HTTPS)
      sameSite: "none",       // Required for cross-origin (Vercel + Render)
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      path: "/",
    });

    // Return sanitized user (no password_hash)
    res.json({
      message: "Login successful",
      user: sanitizeUser(user)
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Verify Session
exports.verifySession = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        valid: false,
        message: "No token found",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const result = await pool.query(
      `SELECT 
        id, first_name, last_name, email, role, 
        profile_picture_url, phone, status, bio, 
        qualifications, created_at, last_login
       FROM users 
       WHERE id = $1`,
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        valid: false,
        message: "User not found",
      });
    }

    const user = result.rows[0];

    if (user.status !== "active") {
      return res.status(403).json({
        valid: false,
        message: "Account is inactive",
      });
    }

    res.json({
      valid: true,
      user,
    });
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({
      valid: false,
      message: "Invalid or expired token",
    });
  }
};

// Logout
exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });

  res.json({
    message: "Logged out successfully",
  });
};