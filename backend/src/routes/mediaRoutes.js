const express = require('express');
const { protect, admin } = require('../middlewares/authMiddleware');
const { presignGalleryVideoUpload, completeGalleryVideoUpload } = require('../controllers/mediaController');

const router = express.Router();

router.post('/gallery-videos/presign', protect, admin, presignGalleryVideoUpload);
router.post('/gallery-videos/complete', protect, admin, completeGalleryVideoUpload);

module.exports = router;

