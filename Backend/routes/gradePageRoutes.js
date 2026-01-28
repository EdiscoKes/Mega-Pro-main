


// routes/gradePageRoutes.js
const express = require("express");
const router = express.Router();
const {
  getTeacherClasses,
  getClassGrades,
  saveGrades,
    getStudentHomeroomReport
} = require("../controllers/gradePageController");
const { protect, restrictTo } = require("../middleware/authMiddleware");

router.use(protect, restrictTo("teacher"));

router.get("/classes", getTeacherClasses);
router.get("/class/:classId", getClassGrades);
router.post("/save", saveGrades);
router.get("/homeroom/:classId/report/:studentId", getStudentHomeroomReport);



module.exports = router;