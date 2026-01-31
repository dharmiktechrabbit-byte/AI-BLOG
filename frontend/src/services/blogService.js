// Blog service for managing blog posts (simulated backend)
const STORAGE_KEY = 'blog_posts';

// Helper to generate unique ID
const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

// Helper to generate slug from title
const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
};

const blogService = {
  // Get all blogs
  getAllBlogs: () => {
    const blogsStr = localStorage.getItem(STORAGE_KEY);
    return blogsStr ? JSON.parse(blogsStr) : [];
  },

  // Get single blog by ID
  getBlogById: (id) => {
    const blogs = blogService.getAllBlogs();
    return blogs.find(blog => blog.id === id);
  },

  // Get blog by slug
  getBlogBySlug: (slug) => {
    const blogs = blogService.getAllBlogs();
    return blogs.find(blog => blog.slug === slug);
  },

  // Create new blog
  createBlog: (blogData) => {
    const blogs = blogService.getAllBlogs();
    
    const newBlog = {
      id: generateId(),
      title: blogData.title,
      content: blogData.content,
      slug: blogData.slug || generateSlug(blogData.title),
      featuredImage: blogData.featuredImage || null,
      status: 'unpublished',
      internalLinks: blogData.internalLinks || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    blogs.push(newBlog);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
    
    return newBlog;
  },

  // Update blog
  updateBlog: (id, updates) => {
    const blogs = blogService.getAllBlogs();
    const index = blogs.findIndex(blog => blog.id === id);
    
    if (index === -1) {
      throw new Error('Blog not found');
    }

    blogs[index] = {
      ...blogs[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
    return blogs[index];
  },

  // Delete blog
  deleteBlog: (id) => {
    const blogs = blogService.getAllBlogs();
    const filteredBlogs = blogs.filter(blog => blog.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredBlogs));
    return true;
  },

  // Publish/Unpublish blog
  togglePublishStatus: (id) => {
    const blogs = blogService.getAllBlogs();
    const blog = blogs.find(b => b.id === id);
    
    if (!blog) {
      throw new Error('Blog not found');
    }

    const newStatus = blog.status === 'published' ? 'unpublished' : 'published';
    return blogService.updateBlog(id, { status: newStatus });
  },

  // Check if slug is unique
  isSlugUnique: (slug, excludeId = null) => {
    const blogs = blogService.getAllBlogs();
    return !blogs.some(blog => 
      blog.slug === slug && blog.id !== excludeId
    );
  },

  // Generate unique slug
  generateUniqueSlug: (title, excludeId = null) => {
    let slug = generateSlug(title);
    let counter = 1;
    
    while (!blogService.isSlugUnique(slug, excludeId)) {
      slug = `${generateSlug(title)}-${counter}`;
      counter++;
    }
    
    return slug;
  },

  // Get published blogs only
  getPublishedBlogs: () => {
    const blogs = blogService.getAllBlogs();
    return blogs.filter(blog => blog.status === 'published');
  },

  // Add internal link to blog
  addInternalLink: (blogId, linkData) => {
    const blog = blogService.getBlogById(blogId);
    if (!blog) {
      throw new Error('Blog not found');
    }

    const internalLinks = blog.internalLinks || [];
    internalLinks.push(linkData);

    return blogService.updateBlog(blogId, { internalLinks });
  },

  // Remove internal link
  removeInternalLink: (blogId, linkIndex) => {
    const blog = blogService.getBlogById(blogId);
    if (!blog) {
      throw new Error('Blog not found');
    }

    const internalLinks = blog.internalLinks || [];
    internalLinks.splice(linkIndex, 1);

    return blogService.updateBlog(blogId, { internalLinks });
  }
};

export { blogService, generateSlug };
