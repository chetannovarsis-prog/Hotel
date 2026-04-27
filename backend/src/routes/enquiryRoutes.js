const express = require('express');
const { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry } = require('../controllers/eventEnquiryController');
const { protect, admin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .post(createEnquiry)
  .get(protect, admin, getEnquiries);

router.route('/:id')
  .patch(protect, admin, updateEnquiryStatus);
router.route('/:id')
  .delete(protect, admin, deleteEnquiry);

module.exports = router;
