const express = require ('express');
const { protect, restrictTo } = require("../middleware/authMiddleware.js") ;
const {
  addLessonNote,
  getLessonNotesByClass,
  reviewLessonNote,
} =require( "../controllers/lessonNoteController.js") ;

const router = express.Router();

// ✅ Teacher adds a lesson note
router.post("/", protect, restrictTo("teacher"), addLessonNote);

// ✅ Get lesson notes for a class
router.get("/class/:class_id", protect, getLessonNotesByClass);

// ✅ Admin reviews a lesson note
router.put("/review/:note_id", protect, restrictTo("admin"), reviewLessonNote);

module.exports =router;
