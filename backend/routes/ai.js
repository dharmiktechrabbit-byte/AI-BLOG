const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");
const authenticateToken = require('../middleware/auth');

// Initialize Gemini AI with API key
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// POST /api/ai/generate-titles
router.post('/generate-titles', authenticateToken, async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ 
        success: false, 
        message: 'Topic is required.' 
      });
    }

    const prompt = `Generate 5 engaging and SEO-friendly blog title suggestions for the topic: "${topic}". 
    
    Return ONLY a JSON array with exactly 5 titles. Each title should be unique and compelling.
    Format: ["Title 1", "Title 2", "Title 3", "Title 4", "Title 5"]
    
    Do not include any explanations or additional text, only the JSON array.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });
    
    const text = response.text;

    let titles;
    try {
      const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      titles = JSON.parse(cleanText);
    } catch (parseError) {
      titles = text.split('\n')
        .filter(line => line.trim().length > 0)
        .slice(0, 5);
    }

    if (!Array.isArray(titles) || titles.length === 0) {
      throw new Error('Failed to generate valid titles');
    }

    res.json({ 
      success: true, 
      titles: titles.slice(0, 5)
    });

  } catch (error) {
    console.error('Error generating titles:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error generating titles.',
      error: error.message 
    });
  }
});

// POST /api/ai/generate-article
router.post('/generate-article', authenticateToken, async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title is required.' 
      });
    }

    const prompt = `Write a comprehensive blog article with the title: "${title}"
    
    Requirements:
    - Article length: 800-1000 words
    - Use proper HTML formatting with headings (h2, h3), paragraphs (p), and lists where appropriate
    - Include an introduction, main content sections, and conclusion
    - Make it engaging, informative, and SEO-friendly
    - Use subheadings to break up the content
    
    Return ONLY the HTML content of the article body. Do not include the title in the content.
    Do not wrap the response in markdown code blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });
    
    let content = response.text;
    content = content.replace(/```html\n?/g, '').replace(/```\n?/g, '').trim();

    res.json({ 
      success: true, 
      content,
      wordCount: content.split(/\s+/).filter(word => word.length > 0).length
    });

  } catch (error) {
    console.error('Error generating article:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error generating article.',
      error: error.message 
    });
  }
});

// POST /api/ai/generate-image
router.post('/generate-image', authenticateToken, async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title is required.' 
      });
    }

    const prompt = `Based on this blog title: "${title}"
    
    Generate a detailed image description that could be used to create a featured image for this blog post.
    The description should be:
    - Highly visual and specific
    - Professional and relevant to the topic
    - Suitable for an AI image generator
    - 1-2 sentences maximum
    
    Return ONLY the image description text, nothing else.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });
    
    const imagePrompt = response.text.trim();

    res.json({ 
      success: true, 
      imagePrompt,
      imageUrl: `https://placehold.co/1200x630/EEE/31343C?text=${encodeURIComponent(title.substring(0, 50))}`
    });

  } catch (error) {
    console.error('Error generating image:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error generating image.',
      error: error.message 
    });
  }
});

module.exports = router;