const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const { getNews } = require('../controllers/newsController');

router.get('/', authMiddleware, getNews);

module.exports = router;
