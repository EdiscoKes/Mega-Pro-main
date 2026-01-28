// for user aunthentication

// routes/Auth.js
const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");

router.get("/verify", authenticate, (req, res) => {
  // return user info from token payload
  res.json({ user: req.user });
});

module.exports = router;



// router.get("/verify", authMiddleware, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

