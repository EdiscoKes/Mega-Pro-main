import express from "express";
import {
  createOrUpdateTimetable,
  getClassTimetable,
  getTeacherTimetable,
  deleteTimetableEntry
} from "../controllers/timetableController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.post("/", protect, adminOnly, createOrUpdateTimetable);
router.delete("/:id", protect, adminOnly, deleteTimetableEntry);

// Teacher / Parent view
router.get("/class/:class_id", protect, getClassTimetable);
router.get("/teacher", protect, getTeacherTimetable);

export default router;
