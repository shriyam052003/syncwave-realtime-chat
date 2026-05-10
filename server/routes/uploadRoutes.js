const express = require('express');
const { upload } = require('../config/cloudinary');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', protect, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.json({
    success: true,
    data: {
      url: req.file.path,
      type: req.file.mimetype.startsWith('image') ? 'image' : 'file',
    },
  });
});

module.exports = router;
