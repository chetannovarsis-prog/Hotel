const prisma = require('../config/db');

// --- GALLERY ---
const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};
    const items = await prisma.galleryItem.findMany({ where });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createGalleryItem = async (req, res) => {
  try {
    const { url, category, label, type } = req.body;
    const item = await prisma.galleryItem.create({
      data: { url, category, label, type: type || 'image' }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteGalleryItem = async (req, res) => {
  try {
    await prisma.galleryItem.delete({ where: { id: req.params.id } });
    res.json({ message: 'Item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- BLOG ---
const getBlogs = async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBlog = async (req, res) => {
  try {
    const { title, content, image, seoTitle, seoDesc, author } = req.body;
    const blog = await prisma.blog.create({
      data: { title, content, image, seoTitle, seoDesc, author }
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBlog = async (req, res) => {
  try {
    const { title, content, image, seoTitle, seoDesc, author } = req.body;
    const blog = await prisma.blog.update({
      where: { id: req.params.id },
      data: { title, content, image, seoTitle, seoDesc, author }
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBlog = async (req, res) => {
  try {
    await prisma.blog.delete({ where: { id: req.params.id } });
    res.json({ message: 'Blog post removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- TESTIMONIALS ---
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany();
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const { name, rating, comment, image } = req.body;
    const testimonial = await prisma.testimonial.create({
      data: { name, rating, comment, image }
    });
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getGallery, createGalleryItem, deleteGalleryItem,
  getBlogs, createBlog, updateBlog, deleteBlog,
  getTestimonials, createTestimonial
};
