// const jwt = require('jsonwebtoken');

// module.exports = (req, res, next) => {
//   try {
//     const authHeader = req.header('Authorization');
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({ message: 'Access denied: No token provided' });
//     }

//     const token = authHeader.split(' ')[1];
//     const verified = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = verified; // user payload stored in token (id, role, etc.)
//     next();
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };

const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // Read token from cookie instead of Authorization header
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "Access denied: No token" });
    }

    // Verify JWT
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified; // Attach user payload (id, role)
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
