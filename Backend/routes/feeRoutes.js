// const express = require('express');
// const router = express.Router();
// const feeController = require('../controllers/feeController');
// const { protect, restrictTo } = require('../middleware/authMiddleware');

// // ADMIN ROUTES
// router.post('/create', protect, restrictTo('admin'), feeController.createOrUpdateFee);
// router.post('/pay', protect, restrictTo('admin'), feeController.recordPayment);
// router.get('/class/:class_id', protect, restrictTo('admin'), feeController.getClassFeeSummary);

// // PARENT ROUTES
// router.get('/student/:student_id', protect, restrictTo('parent','admin'), feeController.getParentFeeSummary);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const feeController = require("../controllers/feeController");
// const { protect, adminOnly } = require("../middleware/authMiddleware");

// const express = require('express');
// const router = express.Router();
// const feeController = require('../controllers/feeController');
// const { protect, restrictTo } = require('../middleware/authMiddleware');
// const { deleteFee } = require("../controllers/feeController");
// router.get("/all", protect, restrictTo('admin'), feeController.getAllFees);
// router.post("/create", protect, restrictTo('admin'), feeController.createOrUpdateFee);
// router.post("/payment", protect,restrictTo('admin'), feeController.recordPayment);
// router.get("/parent/:student_id", protect, feeController.getParentFeeSummary);
// router.get("/class/:class_id", protect, restrictTo('admin'), feeController.getClassFeeSummary);

// router.delete("/:fee_id", protect, restrictTo("admin"), deleteFee);

// module.exports = router;


const express = require('express');
const router = express.Router();
const feeController = require('../controllers/feeController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.get("/all", protect, restrictTo('admin'), feeController.getAllFees);
router.post("/create", protect, restrictTo('admin'), feeController.createOrUpdateFee);
router.post("/payment", protect, restrictTo('admin'), feeController.recordPayment);
router.get("/parent/:student_id/fees", protect,restrictTo('parent'), feeController.getParentFeeSummary);
router.get("/class/:class_id", protect, restrictTo('admin'), feeController.getClassFeeSummary);
router.delete("/:fee_id", protect, restrictTo("admin"), feeController.deleteFee);

// NEW: Get fees for a specific student
router.get("/student/:id", protect, restrictTo('admin', 'teacher', 'parent'), feeController.getStudentFees);

router.get(
  "/:fee_id/details", protect, restrictTo('admin'),
  
  feeController.getFeeDetails
);

module.exports = router;