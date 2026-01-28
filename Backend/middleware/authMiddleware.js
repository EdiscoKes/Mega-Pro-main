// const jwt = require('jsonwebtoken');
// const pool = require('../config/db');
// require('dotenv').config();

// // Protect middleware to verify JWT
// const protect = async (req, res, next) => {
//   try {
//     let token;
//     if (
//       req.headers.authorization &&
//       req.headers.authorization.startsWith('Bearer')
//     ) {
//       token = req.headers.authorization.split(' ')[1];
//     }

//     if (!token) {
//       return res.status(401).json({ message: 'Not authorized, no token' });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await pool.query('SELECT * FROM users WHERE id = $1', [decoded.id]);

//     if (user.rows.length === 0) {
//       return res.status(401).json({ message: 'Not authorized, user not found' });
//     }

//     req.user = user.rows[0];
//     next();
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ message: 'Not authorized, token failed' });
//   }
// };

// // Restrict to specific roles
// const restrictTo = (...roles) => {
//   return (req, res, next) => {
//     if (!roles.includes(req.user.role)) {
//       return res.status(403).json({ message: 'Not authorized to access this route' });
//     }
//     next();
//   };
// };

// module.exports = { protect, restrictTo };







const jwt = require('jsonwebtoken');
const pool = require('../config/db');
require('dotenv').config();

// Protect middleware using JWT from cookies
const protect = async (req, res, next) => {
  try {
    // 1. Read token from HTTP-only cookie
    const token = req.cookies?.token;
    
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    // 2. Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Find the user using the ID stored in JWT payload
    const user = await pool.query('SELECT * FROM users WHERE id = $1', [decoded.id]);

    if (user.rows.length === 0) {
      return res.status(401).json({ message: 'Not authorized, user not found' });
    }

    // 4. Attach user info to request object
    req.user = user.rows[0];

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Restrict to specific roles
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized to access this route' });
    }
    next();
  };
};

module.exports = { protect, restrictTo };
