


// module.exports = router;
const express = require('express');
const {
  registerUser,
  loginUser,
  logoutUser,
  getAllUsers,
  getUsersByRole,
  getAllParents,
  getUserByEmail,
  updateUserStatus
} = require('../controllers/userController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// User fetching routes
router.get('/', getAllUsers); // GET all users
router.get('/role/:role', getUsersByRole); // GET users by role (admin, parent, teacher)

router.get("/parents/all", getAllParents);
// In your admin routes file — add:
router.get("/by-email/:email", protect, restrictTo('admin'), getUserByEmail);

router.patch(
  "/status/:email",
  protect,
  restrictTo("admin"),
  updateUserStatus
);

module.exports = router;
