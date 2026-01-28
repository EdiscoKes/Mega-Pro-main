// routes/auth.js
const express = require('express');
const router = express.Router();
const { verifySession } = require('../controllers/authControllers');

router.get('/verify-session', verifySession);

module.exports = router;
