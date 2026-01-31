// AI Service for blog generation using Anthropic Claude API
const AI_SERVICE_BASE_URL = 'https://api.anthropic.com/v1/messages';

const aiService = {
  // Generate blog title suggestions based on topic
  generateTitleSuggestions: async (topic) => {
    try {
      const response = await fetch(AI_SERVICE_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Generate 5 compelling, SEO-friendly blog title suggestions for the topic: "${topic}". 
              
              Return ONLY a JSON array of strings, no other text or markdown:
              ["Title 1", "Title 2", "Title 3", "Title 4", "Title 5"]`
            }
          ]
        })
      });

      const data = await response.json();
      const content = data.content[0].text.trim();
      
      // Parse JSON response
      const titles = JSON.parse(content);
      return titles;
    } catch (error) {
      console.error('Error generating titles:', error);
      // Fallback titles if API fails
      return [
        `The Ultimate Guide to ${topic}`,
        `${topic}: Everything You Need to Know`,
        `Top 10 Tips for ${topic}`,
        `${topic} Made Simple: A Beginner's Guide`,
        `Mastering ${topic}: Expert Strategies and Insights`
      ];
    }
  },

  // Generate blog article content
  generateArticle: async (title) => {
    try {
      const response = await fetch(AI_SERVICE_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Write a comprehensive blog article with the title: "${title}"

Requirements:
- 800-1000 words
- Include an introduction
- Use H2 and H3 headings for structure
- Include 4-5 main sections
- Write in an engaging, informative tone
- Include a conclusion
- Format in HTML with proper tags (h2, h3, p)

Return ONLY the HTML content, no markdown code blocks.`
            }
          ]
        })
      });

      const data = await response.json();
      let content = data.content[0].text.trim();
      
      // Remove markdown code blocks if present
      content = content.replace(/```html\n?/g, '').replace(/```\n?/g, '');
      
      return content;
    } catch (error) {
      console.error('Error generating article:', error);
      // Fallback content
      return `
        <h2>Introduction</h2>
        <p>This is a sample article about "${title}". In this comprehensive guide, we'll explore various aspects of this topic.</p>
        
        <h2>Understanding the Basics</h2>
        <p>Let's start by understanding the fundamental concepts and why they matter.</p>
        
        <h2>Key Strategies and Best Practices</h2>
        <p>Here are some proven strategies that can help you succeed.</p>
        
        <h3>Strategy 1</h3>
        <p>First important strategy and how to implement it effectively.</p>
        
        <h3>Strategy 2</h3>
        <p>Second critical approach to consider in your journey.</p>
        
        <h2>Common Challenges and Solutions</h2>
        <p>Every journey has obstacles. Here's how to overcome them.</p>
        
        <h2>Conclusion</h2>
        <p>We've covered the essential aspects of ${title}. Remember to apply these insights consistently for the best results.</p>
      `;
    }
  },

  // Generate featured image (simulated - returns placeholder)
  generateFeaturedImage: async (title) => {
    try {
      // In a real application, this would call an image generation API like DALL-E or Stable Diffusion
      // For demo purposes, we'll use a placeholder service
      const encodedTitle = encodeURIComponent(title);
      const randomSeed = Math.floor(Math.random() * 1000);
      
      // Using placeholder image service with dynamic content
      const imageUrl = `https://source.unsplash.com/1200x630/?${encodedTitle.replace(/%20/g, ',')}&sig=${randomSeed}`;
      
      return {
        url: imageUrl,
        alt: title
      };
    } catch (error) {
      console.error('Error generating image:', error);
      return {
        url: 'https://source.unsplash.com/1200x630/?blog,article',
        alt: title
      };
    }
  }
};

export { aiService };
