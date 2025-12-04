const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const {
  signup,
  login,
  getPreferences,
  updatePreferences
} = require('../controllers/userController');

// Auth (tests hit /users/signup and /users/login)
router.post('/signup', signup);
router.post('/login', login);

// Preferences (protected)
router.get('/preferences', authMiddleware, getPreferences);
router.put('/preferences', authMiddleware, updatePreferences);

module.exports = router;
