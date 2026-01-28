// const express = require("express");
// const router = express.Router();
// const dashboardController = require("../controllers/dashboardController");
// const { protect, restrictTo } = require("../middleware/authMiddleware");

// // All routes protected and admin-only
// router.get("/students/count", protect, restrictTo("admin"), dashboardController.getStudentsCount);
// router.get("/teachers/count", protect, restrictTo("admin"), dashboardController.getTeachersCount);
// router.get("/attendance/summary", protect, restrictTo("admin"), dashboardController.getAttendanceSummary);
// router.get("/fees/summary", protect, restrictTo("admin"), dashboardController.getFeesSummary);
// router.get("/grades/performance-trend", protect, restrictTo("admin"), dashboardController.getPerformanceTrend);
// router.get("/classes/teacher-student-ratio", protect, restrictTo("admin"), dashboardController.getTeacherStudentRatio);
// router.get("/admin-summary",protect, restrictTo("admin") , dashboardController.getAdminDashboardSummary);

// module.exports = router;



const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { protect, restrictTo } = require("../middleware/authMiddleware");

router.get(
  "/admin-summary",
  protect,
  restrictTo("admin"),
  dashboardController.getAdminDashboardSummary
);

router.get(
  "/students/count",
  protect,
  restrictTo("admin"),
  dashboardController.getStudentsCount
);

router.get(
  "/teachers/count",
  protect,
  restrictTo("admin"),
  dashboardController.getTeachersCount
);

router.get(
  "/attendance/summary",
  protect,
  restrictTo("admin"),
  dashboardController.getAttendanceSummary
);

router.get(
  "/fees/summary",
  protect,
  restrictTo("admin"),
  dashboardController.getFeesSummary
);

module.exports = router;
