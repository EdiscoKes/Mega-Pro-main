// // routes/parentRoutes.js
const express = require("express");
const router = express.Router();
const { protect, restrictTo } = require("../middleware/authMiddleware");
const { getAllParentsWithWards, getParentById } = require("../controllers/parentController");
const { getMyWards } = require("../controllers/parentController");
const { getStudentProfileForParent } = require("../controllers/parentController");
const { getWardAcademicReport } = require("../controllers/parentController");
const { getParentProfile } = require("../controllers/parentController");
// const { getParentById } = require('../controllers/parentController');
const { deleteParent } = require('../controllers/parentController');

router.get("/", protect, restrictTo("admin"), getAllParentsWithWards);
// parentRoutes.js
router.get('/my-wards', protect, restrictTo('parent'), getMyWards);

router.get('/parent/student/:studentId/profile', protect, restrictTo('parent'), getStudentProfileForParent);

router.get('/student/:studentId/report', protect, restrictTo('parent'), getWardAcademicReport);
router.get('/profile', protect, restrictTo('parent'), getParentProfile);


router.get(
    "/:parentId",
    protect,
    restrictTo("admin"),
    getParentById
);

router.delete(
    "/:parentId",
    protect,
    restrictTo("admin"),
    deleteParent
);


module.exports = router;




// const express = require("express");
// const router = express.Router();

// const {
//     getAllParentsWithWards,
//     getMyWards,
//     getStudentProfileForParent,
//     getWardAcademicReport,
//     getParentProfile,
//     getParentById,
//     deleteParent
// } = require("../controllers/parentController");

// const {
//     protect,
//     restrictTo
// } = require("../middleware/authMiddleware");

// // ADMIN
// router.get(
//     "/",
//     protect,
//     restrictTo("admin"),
//     getAllParentsWithWards
// );

// router.get(
//     "/:parentId",
//     protect,
//     restrictTo("admin"),
//     getParentById
// );

// router.delete(
//     "/:parentId",
//     protect,
//     restrictTo("admin"),
//     deleteParent
// );

// // PARENT
// router.get(
//     "/my-wards",
//     protect,
//     restrictTo("parent"),
//     getMyWards
// );

// router.get(
//     "/parent/student/:studentId/profile",
//     protect,
//     restrictTo("parent"),
//     getStudentProfileForParent
// );

// router.get(
//     "/student/:studentId/report",
//     protect,
//     restrictTo("parent"),
//     getWardAcademicReport
// );

// router.get(
//     "/profile",
//     protect,
//     restrictTo("parent"),
//     getParentProfile
// );

// module.exports = router;