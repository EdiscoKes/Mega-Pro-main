// // controllers/authController.js////for checking token validity
// const jwt = require('jsonwebtoken');

// exports.verifySession = (req, res) => {
//   const token = req.header('Authorization')?.replace('Bearer ', '');
//   if (!token) return res.status(401).json({ valid: false, message: 'No token' });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     res.json({ valid: true, user: decoded });
//   } catch (err) {
//     res.status(401).json({ valid: false, message: 'Invalid token' });
//   }
// };



// controllers/authController.js
// const jwt = require('jsonwebtoken');

// exports.verifySession = (req, res) => {
//   try {
//     // Get token from cookie instead of Authorization header
//     const token = req.cookies?.token; // assuming cookie name is 'token'

//     if (!token) {
//       return res.status(401).json({ valid: false, message: 'No token found' });
//     }

//     // Verify JWT
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Send back user info
//     res.json({ valid: true, user: decoded });
//   } catch (err) {
//     console.error("Token verification failed:", err);
//     res.status(401).json({ valid: false, message: 'Invalid or expired token' });
//   }
// };



const jwt = require('jsonwebtoken');

// Login example (set cookie)
exports.login = (req, res) => {
  const { email, password } = req.body;

  // // TODO: Validate user with DB
  // const user = { id: 1, email }; // example user

  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });

  // Send token as HttpOnly cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: false,      // true if using HTTPS
    sameSite: 'lax',    // 'none' if HTTPS + cross-site
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  });

  res.json({ user });
};

// Verify session using cookie
exports.verifySession = (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ valid: false, message: 'No token found' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({ valid: false, message: 'Invalid or expired token' });
  }
};

// Logout example
exports.logout = (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
  res.json({ message: 'Logged out successfully' });
};

