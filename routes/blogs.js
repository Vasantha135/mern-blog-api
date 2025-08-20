const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// GET blogs with filters
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 5, sort = 'date', search = '', category } = req.query;

    const query = {
      $or: [
        { title: new RegExp(search, 'i') },
        { content: new RegExp(search, 'i') }
      ],
      ...(category && { category })
    };

    const blogs = await Blog.find(query)
      .sort({ [sort]: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Blog.countDocuments(query);

    res.json({ blogs, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Related Posts
router.get('/:id/related', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    const related = await Blog.find({
      _id: { $ne: blog._id },
      category: blog.category
    }).limit(3);

    res.json(related);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
