# Blog Admin System

A modern, AI-powered blog administration system built with React.js and Tailwind CSS. Features intelligent content generation, JWT authentication, and comprehensive blog management capabilities.

## 🌟 Features

### Authentication
- **JWT-based authentication** with protected routes
- Secure login system with hardcoded credentials (demo)
- Session management with localStorage
- Protected admin routes

### AI-Powered Blog Generation
1. **Topic Input**: Enter a blog topic
2. **AI Title Suggestions**: Get 5 AI-generated title options
3. **Article Generation**: Auto-generate 800-1000 word articles with proper structure
4. **Image Generation**: AI-generated featured images based on blog title

### Blog Management
- **Create Blogs**: Multi-step AI-assisted blog creation workflow
- **Edit Content**: Rich text editing with live preview
- **URL Slugs**: Auto-generated SEO-friendly slugs with manual editing
- **Internal Links**: Add and manage internal links (external links blocked)
- **Featured Images**: AI-generated images with regeneration option
- **Publish/Unpublish**: Control blog visibility
- **Delete Blogs**: Remove unwanted content with confirmation

### Admin Dashboard
- **Statistics Overview**: Total blogs, published/unpublished counts
- **Recent Blogs**: Quick access to latest content
- **Search & Filter**: Find blogs by title and status
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🎨 Design

The application features a **modern editorial aesthetic** with:
- Clean, professional typography (Playfair Display + Inter)
- Smooth animations and transitions
- Intuitive user interface
- Responsive layout for all devices
- Dark sidebar with light content area

## 📁 Project Structure

```
blog-admin-system/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   ├── blog/              # Blog-specific components
│   │   ├── common/            # Reusable components
│   │   │   └── ProtectedRoute.jsx
│   │   └── layout/
│   │       └── AdminLayout.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx    # Authentication context
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   ├── Dashboard.jsx      # Admin dashboard
│   │   ├── CreateBlog.jsx     # Blog creation workflow
│   │   └── ManageBlogs.jsx    # Blog management table
│   ├── services/
│   │   ├── authService.js     # Authentication logic
│   │   ├── aiService.js       # AI integration (Claude API)
│   │   └── blogService.js     # Blog CRUD operations
│   ├── utils/                 # Utility functions
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or extract the project**
   ```bash
   cd blog-admin-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials
```
Username: admin
Password: admin123
```

## 🔧 Configuration

### AI Service Configuration
The AI service uses the Anthropic Claude API for content generation. To use the API:

1. The API endpoint is configured in `src/services/aiService.js`
2. For production use, you'll need to add your Anthropic API key
3. Update the fetch call to include the authorization header:

```javascript
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'YOUR_API_KEY',
  'anthropic-version': '2023-06-01'
}
```

### Authentication
Currently using hardcoded credentials for demo purposes. For production:
- Replace with real backend API
- Implement proper JWT token generation
- Add refresh token mechanism
- Use secure cookie storage

## 📚 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage Guide

### Creating a Blog

1. **Login** with demo credentials
2. Navigate to **Create Blog** from sidebar
3. **Step 1**: Enter your blog topic
4. **Step 2**: Select from 5 AI-generated titles
5. **Step 3**: Review and edit the generated article
6. **Enhancements**:
   - Edit the URL slug
   - Generate a featured image
   - Add internal links
7. **Save as draft** or **Publish** immediately

### Managing Blogs

1. Navigate to **Manage Blogs**
2. Use **search** to find specific blogs
3. **Filter** by status (all/published/unpublished)
4. **Actions** available:
   - Publish/Unpublish toggle
   - Delete (with confirmation)

### Dashboard

- View statistics at a glance
- Access recent blogs quickly
- Quick links to create or manage content

## 🔐 Security Features

- JWT-based authentication
- Protected routes (unauthenticated users redirected to login)
- Internal link validation (external links blocked)
- Unique slug validation
- XSS protection through React's built-in sanitization

## 🎨 Customization

### Styling
The project uses Tailwind CSS with custom theme configuration:
- Colors defined in `tailwind.config.js`
- Custom animations and utilities
- Responsive breakpoints

### Fonts
- **Display**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Code**: JetBrains Mono (monospace)

To change fonts, update the Google Fonts import in `src/index.css` and the `tailwind.config.js` file.

## 🐛 Known Limitations

1. **Storage**: Uses localStorage (data clears on browser cache clear)
2. **Authentication**: Hardcoded credentials (demo only)
3. **AI Integration**: Requires valid API key for production use
4. **Image Generation**: Uses placeholder service (Unsplash)
5. **No Backend**: All data stored in browser localStorage

## 🔮 Future Enhancements

- [ ] Real backend API integration
- [ ] Database persistence
- [ ] Image upload functionality
- [ ] Rich text editor (WYSIWYG)
- [ ] SEO meta tags management
- [ ] Categories and tags
- [ ] User roles and permissions
- [ ] Analytics and insights
- [ ] Content scheduling
- [ ] Multi-language support

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Technical Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Icons**: Lucide React
- **HTTP Client**: Axios (for API calls)
- **AI**: Anthropic Claude API

## 🤝 Contributing

This is a demo project. For production use, consider:
- Adding comprehensive tests (Jest, React Testing Library)
- Implementing proper error boundaries
- Adding loading states for all async operations
- Implementing proper form validation
- Adding accessibility improvements (ARIA labels, keyboard navigation)

## 📞 Support

For issues or questions about this demo project, please refer to the code comments and documentation within the source files.

---

**Built with ❤️ using React and AI**
