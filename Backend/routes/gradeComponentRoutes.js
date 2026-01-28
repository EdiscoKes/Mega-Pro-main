// // routes/gradeComponentRoutes.js
// const express = require('express');
// const router = express.Router();
// const controller = require('../controllers/gradeComponentController');
// const { protect, restrictTo } = require('../middleware/authMiddleware');

// router.post('/', protect, restrictTo('teacher'), controller.createGradeComponent);
// router.get('/subject/:subject_id', protect, restrictTo('teacher','admin'), controller.getGradeComponentsBySubject);
// router.put('/:id', protect, restrictTo('teacher'), controller.updateGradeComponent);
// router.delete('/:id', protect, restrictTo('teacher'), controller.deleteGradeComponent);
// router.get('/:id', protect, restrictTo('teacher', 'admin'), controller.getGradeComponent);

// module.exports = router;






const express = require('express');
const router = express.Router();
const {
  createGradeComponent,
  getGradeComponentsBySubject,
 
} = require('../controllers/gradeComponentController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

// Create component
router.post(
  '/',
  protect,
  restrictTo('admin', 'teacher'),
  createGradeComponent
);

// Get components per subject
router.get(
  '/:subjectId',
  protect,
  restrictTo('admin', 'teacher'),
  getGradeComponentsBySubject
);


module.exports = router;
