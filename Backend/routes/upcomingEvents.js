const express = require('express');
const router = express.Router();
const { 
  createEvent, 
  getAllEvents, 
  getActiveEvents, 
  updateEvent, 
  deleteEvent 
} = require('../controllers/upcomingEventsController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

router.post('/', protect, restrictTo('admin'), createEvent);
router.get('/', protect, getAllEvents);           // Admin view
router.get('/active', getActiveEvents);           // All users view

router.put('/:id', protect, restrictTo('admin'), updateEvent);
router.delete('/:id', protect, restrictTo('admin'), deleteEvent);

module.exports = router;