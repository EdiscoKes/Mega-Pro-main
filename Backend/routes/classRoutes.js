// // const express = require("express");
// // const router = express.Router();
// // const {
// //   createClass,
// //   getAllClasses,
// //   getClassById,
// //   updateClass,
// //   deleteClass,
// //    assignTeacherToClass
// // } = require('../controllers/classController');
// // const { protect, restrictTo } = require('../middleware/authMiddleware');

// // router.get('/teachers', protect, restrictTo('admin'),);
// // // ✅ Assign teacher to a class (Admin only)
// // router.post('/assign-teacher', protect, restrictTo('admin'), assignTeacherToClass);

// // // Admin can create and delete classes
// // router.post('/', protect, restrictTo('admin'), createClass);
// // router.get('/', protect, getAllClasses);
// // router.get('/:id', protect, getClassById);
// // router.put('/:id', protect, restrictTo('admin'), updateClass);
// // router.delete('/:id', protect, restrictTo('admin'), deleteClass);




// // module.exports = router;

// // // export default router;
// // // module.exports = router;


// // // const express = require('express');
// // // const router = express.Router();
// // // const {
// // //   createClass,
// // //   getAllClasses,
// // //   getClassById,
// // //   updateClass,
// // //   deleteClass
// // // } = require('../controllers/classController');
// // // const { protect, restrictTo } = require('../middleware/authMiddleware');

// // // // Admin can create and delete classes
// // // router.post('/', protect, restrictTo('admin'), createClass);
// // // router.get('/', protect, getAllClasses);
// // // router.get('/:id', protect, getClassById);
// // // router.put('/:id', protect, restrictTo('admin'), updateClass);
// // // router.delete('/:id', protect, restrictTo('admin'), deleteClass);

// const express = require("express");
// const router = express.Router();

// const {
//   createClass,
//   getAllClasses,
//   getClassById,
//   updateClass,
//   deleteClass,
//   assignTeacherToClass,
//   getAllParents,
//   getTeacherClasses,
//   getSubjectsForClass,
// } = require("../controllers/classController");


// const { getAllTeachers } = require("../controllers/classController");






// const { protect, restrictTo } = require("../middleware/authMiddleware");




// // Assign teacher 
// router.post("/assign-teacher", protect, restrictTo("admin"), assignTeacherToClass);
// // Admin can create classes
// // Get teachers list (optional future feature)
// router.get("/teachers", protect, restrictTo("admin"), getAllTeachers);
// router.post("/", protect, restrictTo("admin"), createClass);

// // Get classes
// router.get("/", protect, getAllClasses);
// router.get("/:id", protect, getClassById);

// // Update + Delete class (Admin only)
// router.put("/:id", protect, restrictTo("admin"), updateClass);
// router.delete("/:id", protect, restrictTo("admin"), deleteClass);

// router.get("/classes", getAllClasses);
// // router.get('/classes', getAllClasses);
// router.get('/parents', getAllParents);
// // router
// router.get('/classes/teacher', protect, restrictTo('teacher'), getTeacherClasses);


// router.get("/:classId/subjects", getSubjectsForClass);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const {
//   createClass,
//   getAllClasses,
//   getClassById,
//   updateClass,
//   deleteClass,
//   assignTeacherToClass,
//   getTeacherClasses,        // ← your function
//   getSubjectsForClass,
// } = require("../controllers/classController");

// const { protect, restrictTo } = require("../middleware/authMiddleware");

// // 👇 SPECIFIC ROUTES FIRST (very important!)
// router.get("/teachers", protect, restrictTo("teacher","admin"), getTeacherClasses);
// router.get("/:classId/subjects", protect, getSubjectsForClass);

// // 👇 Dynamic route LAST
// router.get("/:id", protect, getClassById);

// // Other routes...
// router.get("/", protect, getAllClasses);
// router.post("/", protect, restrictTo("admin"), createClass);
// router.put("/:id", protect, restrictTo("admin"), updateClass);
// router.delete("/:id", protect, restrictTo("admin"), deleteClass);
// router.post("/assign-teacher", protect, restrictTo("admin"), assignTeacherToClass);

// module.exports = router; 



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

router.get("/teacher", protect, restrictTo("teacher","admin"), getTeacherClasses);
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