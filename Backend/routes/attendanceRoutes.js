




const  express = require('express') ;
const {
  addStudentToClass,
  getClassRoster,
  recordAttendance,
  getAttendanceByClassAndDate,
  getStudentAttendanceHistory
} = require( '../controllers/attendanceController.js');
const { protect, restrictTo } =require('../middleware/authMiddleware.js') ;

const router = express.Router();

// Teacher/Admin
router.post('/class/add-student', protect, restrictTo('teacher', 'admin'), addStudentToClass);
router.get('/class/:classId/roster', protect, restrictTo('teacher', 'admin'), getClassRoster);
router.post('/class/:classId/attendance', protect, restrictTo('teacher', 'admin'), recordAttendance);
router.get('/class/:classId/attendance', protect, restrictTo('teacher', 'admin'), getAttendanceByClassAndDate);

// Parent
router.get('/student/:studentId/history', protect, restrictTo('parent', 'admin','teacher'), getStudentAttendanceHistory);

// export default router;
module.exports = router;