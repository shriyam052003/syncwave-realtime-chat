const express = require('express');
const { searchUsers, getMe } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/me', getMe);
router.get('/search', searchUsers);

module.exports = router;
