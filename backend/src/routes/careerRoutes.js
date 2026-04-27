const express = require('express');
const {
  createCareerApplication,
  getCareers,
  updateCareerStatus,
  deleteCareerApplication,
} = require('../controllers/careerController');
const { protect, admin } = require('../middlewares/authMiddleware');

const router = express.Router();

// Public routes
router.post('/', createCareerApplication);

// Protected admin routes
router.get('/', protect, admin, getCareers);
router.patch('/:id', protect, admin, updateCareerStatus);
router.delete('/:id', protect, admin, deleteCareerApplication);

module.exports = router;
