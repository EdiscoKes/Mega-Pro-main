// routes/adminRoutes.js
const express = require('express');
const { addToWhitelist,getWhitelist,deleteFromWhitelist } = require('../controllers/adminController');
const verifyToken = require('../middleware/verifyToken');
const isAdmin = require('../middleware/isAdmin');

// const { protect, restrictTo } = require('../middleware/authMiddleware');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const router = express.Router();

// Fetch all whitelist entries (admin only)
router.get('/whitelist', protect, restrictTo('admin'), getWhitelist);

// Only admins can add to whitelist
router.post('/whitelist', protect, restrictTo('admin'), addToWhitelist);

// Delete email from whitelist (admin only)
router.delete('/whitelist/:email', protect, restrictTo('admin'), deleteFromWhitelist);


module.exports = router; 
