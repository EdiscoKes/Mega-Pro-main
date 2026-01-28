



// const express = require('express'); 
// const router = express.Router();
// const controller = require('../controllers/gradeController');
// const { protect, restrictTo } = require('../middleware/authMiddleware');

// // -----------------------------
// // Class report (Teacher/Admin) — place BEFORE generic student route
// router.get('/class/:class_id/:subject_id', protect, restrictTo('teacher','admin'), controller.getGradesByClassAndSubject);

// // Add a grade (Teacher/Admin)
// router.post('/', protect, restrictTo('teacher','admin'), controller.addGrade);

// // View single student grades (Teacher/Parent/Admin)
// router.get('/:student_id/:subject_id/:class_id', protect, restrictTo('teacher','parent','admin'), controller.getGradesByStudentAndSubject);

// // Update a grade (Teacher/Admin)
// router.put('/:id', protect, restrictTo('teacher','admin'), controller.updateGrade);

// // Delete a grade (Teacher/Admin)
// router.delete('/:id', protect, restrictTo('teacher','admin'), controller.deleteGrade);

// module.exports = router;







// // routes/gradeRoutes.js
// const express = require('express');
// const router = express.Router();
// const controller = require('../controllers/gradeController');
// const { protect, restrictTo } = require('../middleware/authMiddleware');

// router.use(protect);

// // Teacher & Admin only
// router.get('/grid/:class_id', restrictTo('teacher', 'admin'), controller.getGradingGrid);
// router.post('/bulk', restrictTo('teacher', 'admin'), controller.bulkSaveGrades);
// router.post('/', restrictTo('teacher', 'admin'), controller.addGrade);
// router.put('/:id', restrictTo('teacher', 'admin'), controller.updateGrade);
// router.delete('/:id', restrictTo('teacher', 'admin'), controller.deleteGrade);

// // Add this line (can be public with internal checks)
// router.get('/student/:student_id/class/:class_id', controller.getStudentGrades);

// module.exports = router;

const express = require('express');
const router = express.Router();
const {
  createGradeItem,
  gradeStudent,
  getGradesForTeacher,
  getGradesForParent,
  deleteGrade,
    getTeacherAssignments,
    getGradeComponents

} = require('../controllers/gradeController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

// 🔐 All routes protected
router.use(protect);

/* ================= TEACHER ================= */
router.post(
  '/items',
  restrictTo('teacher'),
  createGradeItem
);

router.post(
  '/grade',
  restrictTo('teacher'),
  gradeStudent
);

router.get(
  '/teacher/:classId/:subjectId',
  restrictTo('teacher'),
  getGradesForTeacher
);

/* ================= PARENT ================= */
router.get(
  '/parent',
  restrictTo('parent'),
  getGradesForParent
);

/* ================= ADMIN / TEACHER ================= */
router.delete(
  '/:id',
  restrictTo('admin', 'teacher'),
  deleteGrade
);

router.get('/teacher/assignments', restrictTo('teacher'), getTeacherAssignments);




/* ================= GRADE COMPONENTS ================= */
router.get(
  '/components',
  restrictTo('teacher', 'admin'),
  getGradeComponents
);

module.exports = router;
