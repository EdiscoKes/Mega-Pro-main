const express = require('express')
const router = express.Router();
const { protect, restrictTo } = require("../middleware/authMiddleware");

const resetPassword = require("../resetPassword")
const generatetoken = require("../generateToken")


router.post('/auth/forgot-password',generatetoken.forgotPassword)
router.post('/auth/reset-password',resetPassword.verifyOtpAndResetPassword)


module.exports = router;