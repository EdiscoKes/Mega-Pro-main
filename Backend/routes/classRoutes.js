

const express = require("express");
const router = express.Router();

const {
  createClass,
  getAllClasses,
  getClassById,
  updateClass,
  deleteClass,
  assignTeacherToClass,
  getAllParents,
  getTeacherClasses,
} = require("../controllers/classController");


const { getAllTeachers } = require("../controllers/classController");






const { protect, restrictTo } = require("../middleware/authMiddleware");




// Assign teacher 
router.post("/assign-teacher", protect, restrictTo("admin"), assignTeacherToClass);
// Admin can create classes
// Get teachers list (optional future feature)
router.get("/teachers", protect, restrictTo("admin"), getAllTeachers);
router.post("/", protect, restrictTo("admin"), createClass);

router.get("/teacher", protect, restrictTo("teacher", "admin"), getTeacherClasses);
// Get classes
router.get("/", protect, getAllClasses);
router.get("/:id", protect, getClassById);

// Update + Delete class (Admin only)
router.put("/:id", protect, restrictTo("admin"), updateClass);
router.delete("/:id", protect, restrictTo("admin"), deleteClass);

router.get("/classes", getAllClasses);
// router.get('/classes', getAllClasses);
router.get('/parents', getAllParents);


module.exports = router;