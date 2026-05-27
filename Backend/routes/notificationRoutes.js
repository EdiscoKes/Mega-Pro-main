




const express = require('express');
const router = express.Router();
const {
  createNotification,
  getNotifications,
  getUnreadCount,           // ← new unread count
  getNotificationById,
  updateNotification,
  deleteNotification,        // hard delete
  softDeleteNotification,
  markAsRead,
  saveDeviceToken,
  deleteAllNotifications,
  softDeleteAllNotifications        // ← new route handler
} = require('../controllers/notificationController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

// ────────────────────────────────────────────────
// Specific routes first (prevent overlap)
router.get('/unread-count', protect, getUnreadCount);          // specific before :id

// ────────────────────────────────────────────────
// Public / authenticated
router.get('/', protect, getNotifications);                    // list
router.patch('/:id/read', protect, markAsRead);                // mark read

// ────────────────────────────────────────────────
// Single notification by ID (after specific routes)
router.get('/:id', protect, getNotificationById);              // single detail

// ────────────────────────────────────────────────
// Admin-only management
router.post('/', protect, restrictTo('admin'), createNotification);
router.put('/:id', protect, restrictTo('admin'), updateNotification);
router.delete('/:id', protect, restrictTo('admin'), deleteNotification); // hard delete

// Soft delete (any authenticated user)
router.delete('/soft/:id', protect, softDeleteNotification);

// the firebase push notification route
router.post("/save-device-token", protect, restrictTo('admin'), saveDeviceToken);

router.delete("/notifications/all", protect, restrictTo('admin'), deleteAllNotifications);
// OR
router.delete("/notifications/all/soft", protect, softDeleteAllNotifications);

module.exports = router;