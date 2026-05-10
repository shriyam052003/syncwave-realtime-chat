const express = require('express');
const { getSmartReplies } = require('../controllers/aiController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/suggest', protect, getSmartReplies);

module.exports = router;
