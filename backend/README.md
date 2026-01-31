# Blog Admin Backend - AI-Powered Blog Generation

Backend API for an admin panel that generates blog content using Google's Gemini AI.

## Features

- ✅ JWT Authentication
- ✅ AI-powered blog title generation (5 suggestions)
- ✅ AI-powered article content generation (800-1000 words)
- ✅ AI-powered featured image generation
- ✅ Internal link management (external links restricted)
- ✅ Auto-generated URL slugs with uniqueness validation
- ✅ Publish/Unpublish functionality
- ✅ Complete CRUD operations for blogs
- ✅ Word count tracking

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **AI:** Google Gemini API
- **Authentication:** JWT
- **Other:** Slugify, bcryptjs, CORS

## Installation

### 1. Clone the repository

```bash
cd blog-admin-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the `.env` file with your credentials:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/blog-admin
JWT_SECRET=your_super_secret_jwt_key_change_this
GEMINI_API_KEY=your_gemini_api_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### 4. Get Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key"
4. Copy the key and paste it in your `.env` file

### 5. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Ubuntu/Debian
sudo systemctl start mongod

# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 6. Run the server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:5000`

## API Documentation

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful.",
  "token": "jwt_token_here",
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

#### Verify Token
```http
POST /api/auth/verify
Authorization: Bearer {token}
```

### AI Operations

All AI endpoints require authentication.

#### Generate Title Suggestions
```http
POST /api/ai/generate-titles
Authorization: Bearer {token}
Content-Type: application/json

{
  "topic": "Parenting Tips"
}
```

**Response:**
```json
{
  "success": true,
  "titles": [
    "10 Essential Parenting Tips for New Parents",
    "The Ultimate Guide to Positive Parenting",
    "Parenting Hacks: Making Life Easier with Kids",
    "Building Strong Parent-Child Relationships",
    "Modern Parenting: Balancing Work and Family"
  ]
}
```

#### Generate Article Content
```http
POST /api/ai/generate-article
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "10 Essential Parenting Tips for New Parents"
}
```

**Response:**
```json
{
  "success": true,
  "content": "<h2>Introduction</h2><p>Becoming a parent...</p>",
  "wordCount": 923
}
```

#### Generate Featured Image
```http
POST /api/ai/generate-image
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "10 Essential Parenting Tips for New Parents"
}
```

**Response:**
```json
{
  "success": true,
  "imagePrompt": "A warm, professional photograph of diverse parents...",
  "imageUrl": "https://placehold.co/1200x630/..."
}
```

### Blog Management

#### Get All Blogs
```http
GET /api/blogs
Authorization: Bearer {token}

# Optional query parameters
?status=published
?search=parenting
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "blogs": [
    {
      "_id": "...",
      "title": "10 Essential Parenting Tips",
      "slug": "10-essential-parenting-tips",
      "status": "published",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "publishedAt": "2024-01-16T14:20:00.000Z",
      "wordCount": 923,
      "featuredImage": "https://..."
    }
  ]
}
```

#### Get Single Blog
```http
GET /api/blogs/:id
Authorization: Bearer {token}
```

#### Create Blog
```http
POST /api/blogs
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "10 Essential Parenting Tips",
  "content": "<h2>Introduction</h2><p>Becoming a parent...</p>",
  "featuredImage": "https://image-url.com/image.jpg",
  "slug": "parenting-tips-2024",
  "internalLinks": [
    {
      "text": "Related Article",
      "url": "/blog/another-article"
    }
  ]
}
```

#### Update Blog
```http
PUT /api/blogs/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "<p>Updated content...</p>"
}
```

#### Publish Blog
```http
PATCH /api/blogs/:id/publish
Authorization: Bearer {token}
```

#### Unpublish Blog
```http
PATCH /api/blogs/:id/unpublish
Authorization: Bearer {token}
```

#### Delete Blog
```http
DELETE /api/blogs/:id
Authorization: Bearer {token}
```

#### Add Internal Link
```http
POST /api/blogs/:id/internal-links
Authorization: Bearer {token}
Content-Type: application/json

{
  "text": "Check out this article",
  "url": "/blog/related-post"
}
```

Note: Only internal links (starting with `/` or `#`) are allowed.

## Project Structure

```
blog-admin-backend/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   └── auth.js             # JWT authentication middleware
├── models/
│   └── Blog.js             # Blog schema
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── blog.js             # Blog CRUD routes
│   └── ai.js               # AI generation routes
├── .env.example            # Environment variables template
├── .gitignore
├── package.json
├── server.js               # Main application file
└── README.md
```

## Key Features Explained

### 1. JWT Authentication
- Hardcoded admin credentials (username: admin, password: admin123)
- Tokens expire in 24 hours
- All protected routes require valid JWT token

### 2. AI Integration
- Uses Google Gemini 2.0 Flash model
- Generates 5 title suggestions from a topic
- Creates 800-1000 word articles with proper HTML structure
- Generates image descriptions for featured images

### 3. Slug Management
- Auto-generates slugs from titles using slugify
- Ensures uniqueness by appending numbers if needed
- Allows manual slug editing
- Validates uniqueness on create and update

### 4. Internal Links Only
- Validates that links start with `/` or `#`
- Rejects external URLs
- Stores links as array of {text, url} objects

### 5. Publish/Unpublish
- Blogs start as "draft" status
- Publishing sets status to "published" and records publishedAt timestamp
- Unpublishing changes status to "unpublished"
- Can control visibility based on status

## Testing the API

You can test the API using tools like:
- **Postman** - Import the endpoints
- **Thunder Client** (VS Code extension)
- **cURL** - Command line testing

### Example cURL Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Example cURL with Auth:
```bash
curl -X GET http://localhost:5000/api/blogs \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong random string
2. Change `ADMIN_PASSWORD` to a secure password
3. Set `NODE_ENV=production`
4. Use a production MongoDB instance (MongoDB Atlas recommended)
5. Enable HTTPS
6. Set up proper CORS origins
7. Add rate limiting
8. Set up logging and monitoring

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify network connectivity

### Gemini API Error
- Verify your API key is correct
- Check API quota limits
- Ensure you have billing enabled if required

### JWT Token Error
- Check if token is expired (24h validity)
- Verify Authorization header format: `Bearer {token}`
- Ensure JWT_SECRET matches on server

## Future Enhancements

- [ ] Add image upload functionality
- [ ] Integrate actual image generation API (DALL-E, Stable Diffusion)
- [ ] Add rich text editor support
- [ ] Implement blog categories and tags
- [ ] Add SEO meta fields
- [ ] Implement analytics tracking
- [ ] Add user roles and permissions
- [ ] Implement draft auto-save

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
