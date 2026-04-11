const express = require('express');
const {
  getGallery, createGalleryItem, deleteGalleryItem,
  getBlogs, createBlog, updateBlog, deleteBlog,
  getTestimonials, createTestimonial
} = require('../controllers/cmsController');
const { protect, admin } = require('../middlewares/authMiddleware');

const router = express.Router();

// Gallery
router.route('/gallery')
  .get(getGallery)
  .post(protect, admin, createGalleryItem);
router.delete('/gallery/:id', protect, admin, deleteGalleryItem);

// Blogs
router.route('/blogs')
  .get(getBlogs)
  .post(protect, admin, createBlog);
router.route('/blogs/:id')
  .patch(protect, admin, updateBlog)
  .delete(protect, admin, deleteBlog);

// Testimonials
router.route('/testimonials')
  .get(getTestimonials)
  .post(protect, admin, createTestimonial);

module.exports = router;
