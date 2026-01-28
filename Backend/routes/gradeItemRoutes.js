// routes/gradeItemRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/gradeItemController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

// All routes require teacher access
router.use(protect, restrictTo('teacher'));

router.post('/', controller.createGradeItem);
router.get('/class/:class_id', controller.getGradeItemsByClass);
router.put('/:id', controller.updateGradeItem);
router.delete('/:id', controller.deleteGradeItem);
// router.get(
//   '/teacher/:classId/:subjectId',
//   protect, 
//   controller.getGradesForTeacher
// );
router.get(
  '/class/:classId/subject/:subjectId',
  protect,
  restrictTo('teacher', 'admin'),controller.
  getGradeItemsByClassAndSubject
);



module.exports = router;