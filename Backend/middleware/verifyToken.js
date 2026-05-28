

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
