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

const {
    getStudentProfileForAdmin,
    getStudentAcademicReportForAdmin,
    updateParent,
} = require('../controllers/parentController'); // or adminController



router.get("/", protect, restrictTo("admin"), getAllParentsWithWards);
// parentRoutes.js
router.get('/my-wards', protect, restrictTo("parent"), getMyWards);

router.get('/parent/student/:studentId/profile', protect, restrictTo("parent"), getStudentProfileForParent);

router.get('/student/:studentId/report', protect, restrictTo("parent"), getWardAcademicReport);
router.get('/profile', protect, restrictTo("parent", "admin"), getParentProfile);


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


//////////////////////////////////////////////////////////////////////

// ─────────────────────────────────────────────────────────
// 2.  NEW ROUTES  — add to routes/adminRoutes.js
//     (or create routes/adminStudentRoutes.js and mount it)
// ─────────────────────────────────────────────────────────




router.get(
    '/students/:studentId/profile',
    protect,
    restrictTo('admin'),
    getStudentProfileForAdmin
);

router.get(
    '/students/:studentId/report',
    protect,
    restrictTo('admin'),
    getStudentAcademicReportForAdmin
);

router.put(
    "/:parentId",
    protect,
    restrictTo("admin"),
    updateParent
);


module.exports = router;


