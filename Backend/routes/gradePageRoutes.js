


// // routes/gradePageRoutes.js
// const express = require("express");
// const router = express.Router();
// const {
//   getTeacherClasses,
//   getClassGrades,
//   saveGrades,
//     getStudentHomeroomReport
// } = require("../controllers/gradePageController");
// const { protect, restrictTo } = require("../middleware/authMiddleware");

// router.use(protect, restrictTo("teacher"));

// router.get("/classes", getTeacherClasses);
// router.get("/class/:classId", getClassGrades);
// router.post("/save", saveGrades);
// router.get("/homeroom/:classId/report/:studentId", getStudentHomeroomReport);



// module.exports = router;




const express = require("express");
const router = express.Router();

const {
  getTeacherClasses,
  getClassGrades,
  saveGrades,
  getStudentHomeroomReport,

  // 👉 NEW
  getSemesters,
  createSemester,
  deleteSemester,
} = require("../controllers/gradePageController");

const { protect, restrictTo } = require("../middleware/authMiddleware");

router.use(protect);
// protect teacher-only routes
// router.use(protect, restrictTo("teacher"));

// /* =========================
//    CLASS ROUTES
// ========================= */
// router.get("/classes", getTeacherClasses);
// router.get("/class/:classId", getClassGrades);
// router.post("/save", saveGrades);
// router.get("/homeroom/:classId/report/:studentId", getStudentHomeroomReport);

// /* =========================
//    SEMESTER ROUTES (NEW)
// ========================= */

// //Get all semesters
// router.get("/semesters", getSemesters);

// // Create new semester
// router.post("/semesters", createSemester);





// TEACHER ROUTES
router.get("/classes", restrictTo("teacher"), getTeacherClasses);
router.get("/class/:classId", restrictTo("teacher"), getClassGrades);
router.post("/save", restrictTo("teacher"), saveGrades);
router.get("/homeroom/:classId/report/:studentId", restrictTo("teacher"), getStudentHomeroomReport);

// ADMIN SEMESTER ROUTES
router.get("/semesters", restrictTo("admin", "teacher","parent"), getSemesters);
router.post("/semesters", restrictTo("admin"), createSemester);
router.delete("/semesters/:id", restrictTo("admin"), deleteSemester);
module.exports = router;