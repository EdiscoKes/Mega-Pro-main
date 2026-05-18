

// //authControllers
// const jwt = require('jsonwebtoken');

// // Login example (set cookie)
// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   // // TODO: Validate user with DB
//   // const user = { id: 1, email }; // example user

//   const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });

//   // Send token as HttpOnly cookie
//   res.cookie('token', token, {
//     httpOnly: true,
//     secure: false,      // true if using HTTPS
//     sameSite: 'lax',    // 'none' if HTTPS + cross-site
//     maxAge: 24 * 60 * 60 * 1000 // 1 day
//   });

//   res.json({ user });
// };



const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const bcrypt = require("bcrypt");



const { logEvent } = require("../utils/auditLog");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      await logEvent({
        user_id: user.id,
        action: "LOGIN_FAILED",
        ip_address: req.ip,
        device_info: req.headers["user-agent"],
      });

      return res.status(400).json({ message: "Invalid credentials" });
    }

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

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Verify session using cookie
// exports.verifySession = (req, res) => {
//   try {
//     const token = req.cookies?.token;
//     if (!token) return res.status(401).json({ valid: false, message: 'No token found' });

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     res.json({ valid: true, user: decoded });
//   } catch (err) {
//     console.error("Token verification failed:", err);
//     res.status(401).json({ valid: false, message: 'Invalid or expired token' });
//   }
// };

// Verify session using cookie
exports.verifySession = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        valid: false,
        message: "No token found",
      });
    }

    // decode token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // get FULL user from database
    const result = await pool.query(
      `
      SELECT
        id,
        first_name,
        last_name,
        email,
        role,
        profile_picture_url,
        phone,
        status
      FROM users
      WHERE id = $1
      `,
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        valid: false,
        message: "User not found",
      });
    }

    const user = result.rows[0];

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

// Logout example
exports.logout = (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
  res.json({ message: 'Logged out successfully' });
};

exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
req.session.destroy();
  return res.json({ message: "Logged out successfully" });
};


// exports.logout = (req, res) => {
//   res.clearCookie("token", {
//     httpOnly: true,
//     sameSite: "lax",   // ✅ must match login: you used "lax" there
//     secure: false,      // ✅ must match login: you used false (no HTTPS)
//     path: "/",
//   });

//   // Remove req.session.destroy() unless you actually use express-session
//   return res.json({ message: "Logged out successfully" });
// };

