const express = require("express");
const router = express.Router();
const Blog = require("../models/Blog");
const authenticateToken = require("../middleware/auth");
const slugify = require("slugify");

// Helper function to generate unique slug
async function generateUniqueSlug(title, blogId = null) {
  let slug = slugify(title, {
    lower: true,
    strict: true,
    remove: /[*+~.()'"!:@]/g,
  });

  let counter = 1;
  let uniqueSlug = slug;

  while (true) {
    const query = { slug: uniqueSlug };
    if (blogId) {
      query._id = { $ne: blogId };
    }

    const existingBlog = await Blog.findOne(query);

    if (!existingBlog) {
      break;
    }

    uniqueSlug = `${slug}-${counter}`;
    counter++;
  }

  return uniqueSlug;
}

// GET /api/blogs - Get all blogs (with optional filters)
router.get("/", authenticateToken, async (req, res) => {
  try {
    const { status, search } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .select(
        "title slug status createdAt publishedAt wordCount featuredImage",
      );

    res.json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching blogs.",
      error: error.message,
    });
  }
});

// GET /api/blogs/:id - Get single blog
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    res.json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching blog.",
      error: error.message,
    });
  }
});

// POST /api/blogs - Create new blog
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { title, content, featuredImage, internalLinks, slug } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required.",
      });
    }

    // Generate slug or use provided one
    const finalSlug = slug
      ? await generateUniqueSlug(slug)
      : await generateUniqueSlug(title);

    const blog = new Blog({
      title,
      slug: finalSlug,
      content,
      featuredImage: featuredImage || null,
      internalLinks: internalLinks || [],
      status: "draft",
    });

    await blog.save();

    res.status(201).json({
      success: true,
      message: "Blog created successfully.",
      blog,
    });
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({
      success: false,
      message: "Error creating blog.",
      error: error.message,
    });
  }
});

// PUT /api/blogs/:id - Update blog
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const { title, content, featuredImage, internalLinks, slug } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    // Update fields
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (featuredImage !== undefined) blog.featuredImage = featuredImage;
    if (internalLinks) blog.internalLinks = internalLinks;

    // Update slug if changed
    if (slug && slug !== blog.slug) {
      blog.slug = await generateUniqueSlug(slug, blog._id);
    } else if (title && title !== blog.title && !slug) {
      blog.slug = await generateUniqueSlug(title, blog._id);
    }

    await blog.save();

    res.json({
      success: true,
      message: "Blog updated successfully.",
      blog,
    });
  } catch (error) {
    console.error("Error updating blog:", error);
    res.status(500).json({
      success: false,
      message: "Error updating blog.",
      error: error.message,
    });
  }
});

// PATCH /api/blogs/:id/publish - Publish blog
router.patch("/:id/publish", authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    blog.status = "published";
    blog.publishedAt = new Date();
    await blog.save();

    res.json({
      success: true,
      message: "Blog published successfully.",
      blog,
    });
  } catch (error) {
    console.error("Error publishing blog:", error);
    res.status(500).json({
      success: false,
      message: "Error publishing blog.",
      error: error.message,
    });
  }
});

// PATCH /api/blogs/:id/unpublish - Unpublish blog
router.patch("/:id/unpublish", authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    blog.status = "unpublished";
    await blog.save();

    res.json({
      success: true,
      message: "Blog unpublished successfully.",
      blog,
    });
  } catch (error) {
    console.error("Error unpublishing blog:", error);
    res.status(500).json({
      success: false,
      message: "Error unpublishing blog.",
      error: error.message,
    });
  }
});

// DELETE /api/blogs/:id - Delete blog
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    res.json({
      success: true,
      message: "Blog deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting blog.",
      error: error.message,
    });
  }
});

// POST /api/blogs/:id/internal-links - Add internal link
router.post("/:id/internal-links", authenticateToken, async (req, res) => {
  try {
    const { text, url } = req.body;

    if (!text || !url) {
      return res.status(400).json({
        success: false,
        message: "Link text and URL are required.",
      });
    }

    // Validate that URL is internal (starts with / or domain)
    const isInternal = url.startsWith("/") || url.startsWith("#");

    if (!isInternal) {
      return res.status(400).json({
        success: false,
        message: "Only internal links are allowed.",
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    blog.internalLinks.push({ text, url });
    await blog.save();

    res.json({
      success: true,
      message: "Internal link added successfully.",
      blog,
    });
  } catch (error) {
    console.error("Error adding internal link:", error);
    res.status(500).json({
      success: false,
      message: "Error adding internal link.",
      error: error.message,
    });
  }
});

module.exports = router;
