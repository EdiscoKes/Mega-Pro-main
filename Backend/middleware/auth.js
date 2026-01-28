// // middleware/auth.js
// const jwt = require("jsonwebtoken");
// const secret = process.env.JWT_SECRET ;

// function authenticate(req, res, next) {
//   try {
//     const authHeader = req.headers.authorization || "";
//     if (!authHeader.startsWith("Bearer ")) return res.status(401).json({ message: "No token" });
//     const token = authHeader.split(" ")[1];
//     const payload = jwt.verify(token, secret);
//     req.user = payload; // payload should include id, role, email...
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// }

// function authorizeRole(...allowedRoles) {
//   return (req, res, next) => {
//     if (!req.user) return res.status(401).json({ message: "No user" });
//     if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ message: "Forbidden" });
//     next();
//   };
// }

// module.exports = { authenticate, authorizeRole };


// middleware/auth.js
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

function authenticate(req, res, next) {
  try {
    // 1. Read token from HTTP-only cookie
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: "No token" });
    }

    // 2. Verify the token
    const payload = jwt.verify(token, secret);

    // 3. Attach user data to request object
    req.user = payload;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "No user" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}

module.exports = { authenticate, authorizeRole };
