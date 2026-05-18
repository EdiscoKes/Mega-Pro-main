// const express = require('express');
// const router = express.Router();
// const { protect, restrictTo } = require('../middleware/authMiddleware');
// const helpController = require('../controllers/helpController');

// // User Routes
// router.post('/tickets', protect, helpController.createTicket);
// router.get('/my-tickets', protect, helpController.getMyTickets);
// router.get('/tickets/:ticketId/replies', protect, helpController.getTicketReplies);

// // Admin Routes
// router.get('/tickets', protect, restrictTo('admin'), helpController.getAllTickets);
// router.post('/tickets/:ticketId/reply', protect, restrictTo('admin'), helpController.replyToTicket);

// // FAQ Routes
// router.post('/faqs', protect, restrictTo('admin'), helpController.createFaq);
// router.get('/faqs', protect, helpController.getFaqs);

// module.exports = router;




const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/authMiddleware');
const helpController = require('../controllers/helpController');

// User Routes
router.post('/tickets', protect, helpController.createTicket);
router.get('/my-tickets', protect, helpController.getMyTickets);
router.get('/tickets/:ticketId/replies', protect, helpController.getTicketReplies);

// Admin Routes
router.get('/tickets', protect, restrictTo('admin'), helpController.getAllTickets);
router.post('/tickets/:ticketId/reply', protect, restrictTo('admin'), helpController.replyToTicket);
router.delete('/tickets/:ticketId', protect, restrictTo('admin'), helpController.deleteTicket);   // ← NEW

// FAQ Routes
router.post('/faqs', protect, restrictTo('admin'), helpController.createFaq);
router.get('/faqs', protect, helpController.getFaqs);

module.exports = router;