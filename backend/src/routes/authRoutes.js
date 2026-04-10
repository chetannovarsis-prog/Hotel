const express = require('express');
const { login, register } = require('../controllers/authController');
const { protect, superAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', login);
router.post('/register', protect, superAdmin, register);

module.exports = router;
