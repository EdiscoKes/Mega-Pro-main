const  express = require("express") ;
const { protect, restrictTo } = require("../middleware/authMiddleware.js") ;
const {
  addStudentToClass,
  getClassStudents,
  removeStudentFromClass,
} = require("../controllers/classRosterController.js");

const router = express.Router();

// ✅ Add student to a class  → Admin or Teacher
router.post(
  "/add",
  protect,
  restrictTo("admin", "teacher"),
  addStudentToClass
);

// ✅ View all students in a class  → Admin, Teacher
router.get(
  "/:class_id",
  protect,
  restrictTo("admin", "teacher"),
  getClassStudents
);

// ✅ Remove a student from a class → Admin only
router.delete(
  "/:class_id/:student_id",
  protect,
  restrictTo("admin"),
  removeStudentFromClass
);

// export default router;
module.exports = router;
