const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// GET /api/public/blogs - Get all published blogs (public)
router.get('/blogs', async (req, res) => {
  try {
    const { page = 1, limit = 9, search, tag } = req.query;
    
    let query = { status: 'published' };
    
    // Search by title or content
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by tag
    if (tag) {
      query.tags = tag;
    }
    
    const blogs = await Blog.find(query)
      .select('title slug excerpt featuredImage publishedAt viewCount tags')
      .sort({ publishedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const count = await Blog.countDocuments(query);
    
    res.json({
      success: true,
      blogs,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      total: count
    });
  } catch (error) {
    console.error('Error fetching public blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching blogs.',
      error: error.message
    });
  }
});

// GET /api/public/blogs/:slug - Get single blog by slug (public)
router.get('/blogs/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ 
      slug: req.params.slug,
      status: 'published'
    });
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.'
      });
    }
    
    // Increment view count
    blog.viewCount += 1;
    await blog.save();
    
    // Get related blogs (same tags, excluding current)
    const relatedBlogs = await Blog.find({
      status: 'published',
      _id: { $ne: blog._id },
      tags: { $in: blog.tags }
    })
      .select('title slug excerpt featuredImage publishedAt')
      .limit(3);
    
    res.json({
      success: true,
      blog,
      relatedBlogs
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching blog.',
      error: error.message
    });
  }
});

// POST /api/public/blogs/:slug/comments - Add comment to blog (public)
router.post('/blogs/:slug/comments', async (req, res) => {
  try {
    const { name, email, comment } = req.body;
    
    // Validation
    if (!name || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Name and comment are required.'
      });
    }
    
    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format.'
        });
      }
    }
    
    // Basic spam check
    const spamWords = ['viagra', 'casino', 'lottery', 'winner', 'click here', 'buy now'];
    const containsSpam = spamWords.some(word => 
      comment.toLowerCase().includes(word)
    );
    
    if (containsSpam) {
      return res.status(400).json({
        success: false,
        message: 'Comment flagged as spam.'
      });
    }
    
    const blog = await Blog.findOne({ 
      slug: req.params.slug,
      status: 'published'
    });
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.'
      });
    }
    
    // Add comment (unapproved by default)
    blog.comments.push({
      name: name.trim(),
      email: email ? email.trim() : null,
      comment: comment.trim(),
      approved: false
    });
    
    await blog.save();
    
    res.status(201).json({
      success: true,
      message: 'Comment submitted successfully. It will be visible after moderation.'
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding comment.',
      error: error.message
    });
  }
});

// GET /api/public/blogs/:slug/comments - Get approved comments (public)
router.get('/blogs/:slug/comments', async (req, res) => {
  try {
    const blog = await Blog.findOne({ 
      slug: req.params.slug,
      status: 'published'
    }).select('comments');
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.'
      });
    }
    
    // Only return approved comments
    const approvedComments = blog.comments
      .filter(comment => comment.approved)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json({
      success: true,
      comments: approvedComments
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching comments.',
      error: error.message
    });
  }
});

// GET /api/public/tags - Get all tags (public)
router.get('/tags', async (req, res) => {
  try {
    const blogs = await Blog.find({ status: 'published' }).select('tags');
    
    // Flatten and count tags
    const tagCounts = {};
    blogs.forEach(blog => {
      blog.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    
    // Convert to array and sort by count
    const tags = Object.entries(tagCounts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);
    
    res.json({
      success: true,
      tags
    });
  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tags.',
      error: error.message
    });
  }
});

// GET /api/public/search - Search blogs (public)
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required.'
      });
    }
    
    const blogs = await Blog.find({
      status: 'published',
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ]
    })
      .select('title slug excerpt featuredImage publishedAt')
      .limit(10);
    
    res.json({
      success: true,
      results: blogs
    });
  } catch (error) {
    console.error('Error searching blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching blogs.',
      error: error.message
    });
  }
});

module.exports = router;