// const  express = require("express");
// const { protect, restrictTo } = require("../middleware/authMiddleware.js") ;
// const {
//   createSubject,
//   getAllSubjects,
//   assignSubjectToClass,
//   getSubjectsByClass,
// } = require("../controllers/subjectController.js") ;

// const router = express.Router();

// // ✅ Admin creates a subject
// router.post("/", protect, restrictTo("admin"), createSubject);

// // ✅ View all subjects
// router.get("/", protect, getAllSubjects);

// // ✅ Assign subject to class
// router.post("/assign", protect, restrictTo("admin"), assignSubjectToClass);

// // ✅ Get subjects for a specific class
// router.get("/class/:class_id", protect, getSubjectsByClass);

// module.exports=router;



const express = require("express");
const { protect, restrictTo } = require("../middleware/authMiddleware.js");
const {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
  assignSubjectToClass,
  unassignSubjectFromClass,
  getSubjectsByClass,
  assignTeacherToClassSubject,
  getClassSubjectTeachers,
  removeTeacherFromClassSubject,
  getTeacherSubjects
} = require("../controllers/subjectController.js");

const router = express.Router();

// 1. Static Routes (Must be first)
router.get("/teacher", protect, restrictTo("teacher"), getTeacherSubjects);
router.get("/class/:class_id", protect, getSubjectsByClass);
router.get("/class-teachers/:class_id", protect, getClassSubjectTeachers);

// 2. CRUD Routes
router.get("/", protect, getAllSubjects);
router.post("/", protect, restrictTo("admin"), createSubject);
router.get("/:id", protect, getSubjectById);
router.put("/:id", protect, restrictTo("admin"), updateSubject);
router.delete("/:id", protect, restrictTo("admin"), deleteSubject);

// 3. Assignment Routes
router.post("/assign", protect, restrictTo("admin"), assignSubjectToClass);
router.post("/unassign", protect, restrictTo("admin"), unassignSubjectFromClass);
router.post("/assign-teacher-subject", protect, restrictTo("admin"), assignTeacherToClassSubject);
router.post("/remove-teacher", protect, restrictTo("admin"), removeTeacherFromClassSubject);

module.exports = router;

