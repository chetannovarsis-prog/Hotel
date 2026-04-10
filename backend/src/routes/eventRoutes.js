const express = require('express');
const { getEvents, createEvent, deleteEvent } = require('../controllers/eventEnquiryController');
const { protect, admin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(getEvents)
  .post(protect, admin, createEvent);

router.route('/:id')
  .delete(protect, admin, deleteEvent);

module.exports = router;
