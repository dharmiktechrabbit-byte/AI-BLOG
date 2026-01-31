# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Environment
```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:
- Get it from: https://aistudio.google.com/app/apikey

### Step 3: Start MongoDB
```bash
# Using Docker (easiest)
docker run -d -p 27017:27017 --name mongodb mongo:latest

# OR if you have MongoDB installed locally
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Step 4: Run the Server
```bash
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB Connected: localhost
```

---

## 🧪 Test the API

### Option 1: Use the Test Script
```bash
node test-api.js
```

This will:
1. Login as admin
2. Generate blog titles
3. Generate article content
4. Generate featured image
5. Create a blog post
6. Publish it

### Option 2: Manual Testing with cURL

**1. Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Copy the token from the response.

**2. Generate Titles:**
```bash
curl -X POST http://localhost:5000/api/ai/generate-titles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"topic":"Healthy Eating"}'
```

**3. Generate Article:**
```bash
curl -X POST http://localhost:5000/api/ai/generate-article \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"10 Tips for Healthy Eating"}'
```

### Option 3: Import Postman Collection

1. Open Postman
2. Click "Import"
3. Select `Blog-Admin-API.postman_collection.json`
4. Run "Login" first
5. Token will be saved automatically
6. Test other endpoints

---

## 📝 Complete Blog Creation Flow

Here's the typical workflow:

```javascript
// 1. Login
POST /api/auth/login
{ "username": "admin", "password": "admin123" }

// 2. Generate title suggestions
POST /api/ai/generate-titles
{ "topic": "Parenting Tips" }
// Returns 5 titles

// 3. Select one title and generate article
POST /api/ai/generate-article
{ "title": "10 Essential Parenting Tips for New Parents" }
// Returns HTML content (800-1000 words)

// 4. Generate featured image
POST /api/ai/generate-image
{ "title": "10 Essential Parenting Tips for New Parents" }
// Returns image URL and prompt

// 5. Create the blog
POST /api/blogs
{
  "title": "10 Essential Parenting Tips for New Parents",
  "content": "<h2>Introduction</h2><p>...",
  "featuredImage": "https://...",
  "internalLinks": [...]
}
// Returns blog with auto-generated slug

// 6. Publish the blog
PATCH /api/blogs/{id}/publish
// Blog is now publicly visible
```

---

## 🎯 Key Features to Test

### ✅ JWT Authentication
- Login creates a token valid for 24 hours
- All blog/AI operations require this token
- Token expires after 24h

### ✅ AI Title Generation
- Provides 5 unique title suggestions
- Based on a single topic input
- Uses Gemini 2.0 Flash model

### ✅ AI Article Generation
- Generates 800-1000 word articles
- Proper HTML structure with headings
- SEO-friendly content

### ✅ Auto Slug Generation
- Converts title to URL-friendly slug
- Ensures uniqueness (adds -1, -2 if needed)
- Can be manually edited

### ✅ Internal Links Only
- Only allows links starting with `/` or `#`
- Rejects external URLs
- Stores as array for easy management

### ✅ Publish/Unpublish
- Blogs start as "draft"
- Publishing records timestamp
- Can unpublish anytime

---

## 🔧 Common Issues

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB first!

### Gemini API Error
```
Error: API key not valid
```
**Solution:** Check your `.env` file has correct GEMINI_API_KEY

### JWT Token Error
```
Error: Invalid or expired token
```
**Solution:** Login again to get a new token

---

## 📚 Next Steps

1. Build the frontend admin panel
2. Connect React to these APIs
3. Add rich text editor for content
4. Implement actual image generation (DALL-E, etc.)
5. Add categories and tags
6. Build public blog pages

---

## 💡 Pro Tips

- Use Postman collection for easier testing
- The test script creates a sample blog automatically
- Check MongoDB compass to see your data
- Enable nodemon for auto-reload during development
- Use JWT.io to decode and inspect your tokens

---

## 🆘 Need Help?

- Check the main README.md for detailed API docs
- Review the code comments in route files
- Test with the included test-api.js script
- Import Postman collection for all endpoints

Happy coding! 🚀
