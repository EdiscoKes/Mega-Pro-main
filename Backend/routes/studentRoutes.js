


const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware.js');

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  assignClass,
  linkParent,
} = require('../controllers/studentController.js');

const router = express.Router();

router.post('/', protect, restrictTo('admin', 'teacher'), createStudent);
router.get('/', protect, restrictTo('admin', 'teacher'), getAllStudents);
router.get('/:id', protect, restrictTo('admin', 'teacher'), getStudentById);
router.put('/:id', protect, restrictTo('admin', 'teacher'), updateStudent);
router.delete('/:id', protect, restrictTo('admin', 'teacher'), deleteStudent);

// Extra functionality
// router.put('/:id/assign-class', protect, restrictTo('admin'), assignClass);
// router.put('/:id/link-parent', protect, restrictTo('admin'), linkParent);
router.patch('/:id/assign-class', assignClass);
router.patch('/:id/link-parent', linkParent);

module.exports = router;
