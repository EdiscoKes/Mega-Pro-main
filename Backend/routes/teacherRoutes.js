// routes/teacherRoutes.js
const express = require("express");
const router = express.Router();
const { protect, restrictTo } = require("../middleware/authMiddleware");
const { getAllTeachersWithDetails,deleteTeacher,getMyTeacherDetails } = require("../controllers/teacherController");

// Admin only: Get teachers with full details
router.get("/", protect, restrictTo("admin"), getAllTeachersWithDetails);
router.delete("/:id", protect, restrictTo("admin"), deleteTeacher);
// Teacher-only: Get own details for dashboard
router.get("/me", protect, restrictTo("teacher"), getMyTeacherDetails);

module.exports = router;