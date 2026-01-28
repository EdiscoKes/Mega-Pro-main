const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

// Get all notifications for logged-in user
router.get('/', protect, notificationController.getNotifications);

// Mark one as read
router.patch('/:id/read', protect, notificationController.markAsRead);

module.exports = router;
