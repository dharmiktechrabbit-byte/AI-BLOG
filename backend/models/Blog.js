const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  content: {
    type: String,
    required: true
  },
  featuredImage: {
    type: String, // URL or base64 image data
    default: null
  },
  internalLinks: [{
    text: String,
    url: String
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'unpublished'],
    default: 'draft'
  },
  wordCount: {
    type: Number,
    default: 0
  },
  publishedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

// Calculate word count before saving
blogSchema.pre('save', function(next) {
  if (this.content) {
    this.wordCount = this.content.split(/\s+/).filter(word => word.length > 0).length;
  }
  next();
});

const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;
