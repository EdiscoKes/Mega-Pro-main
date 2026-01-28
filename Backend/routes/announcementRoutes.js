const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/authMiddleware');
const announcementController = require('../controllers/announcementController');

// ✅ Create announcement (Admin or Teacher)
router.post('/', protect, restrictTo('admin'), announcementController.createAnnouncement);

// ✅ View active announcements (Everyone)
router.get('/', protect, announcementController.getActiveAnnouncements);

// ✅ View announcements by audience
router.get('/target/:target', protect, announcementController.getAnnouncementsByTarget);

// ✅ Delete announcement (Admin only)
router.delete('/:id', protect, restrictTo('admin'), announcementController.deleteAnnouncement);

module.exports = router;
