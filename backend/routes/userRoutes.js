const express = require('express');
const router = express.Router();

const { authenticate, isAdmin } = require('../middelware/authMiddleware');
const { getCurrentUser, getAllUsers } = require('../controllers/usercontroller');

router.get('/me', authenticate, getCurrentUser);
router.get('/', authenticate, isAdmin, getAllUsers);

module.exports = router;