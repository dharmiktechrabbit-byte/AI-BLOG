# Blog Admin System - Setup Guide

This guide will help you set up and run the Blog Admin System on your local machine.

## ⚡ Quick Start

### 1. System Requirements
Before starting, ensure you have:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### 2. Verify Node Installation
Open your terminal/command prompt and run:
```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js first.

### 3. Navigate to Project Directory
```bash
cd blog-admin-system
```

### 4. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React and React DOM
- React Router for navigation
- Tailwind CSS for styling
- Vite as the build tool
- Lucide React for icons
- Axios for HTTP requests

**Note**: Installation may take 2-5 minutes depending on your internet speed.

### 5. Start the Development Server
```bash
npm run dev
```

You should see output like:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 6. Open in Browser
The application should automatically open in your default browser at `http://localhost:3000`

If not, manually open your browser and navigate to: `http://localhost:3000`

### 7. Login
Use the demo credentials:
- **Username**: `admin`
- **Password**: `admin123`

## 🎯 First Steps After Login

1. **Explore the Dashboard**
   - View statistics
   - See recent blogs (empty initially)

2. **Create Your First Blog**
   - Click "Create New Blog" button
   - Enter a topic (e.g., "Healthy Eating Tips")
   - Select from AI-generated titles
   - Review and edit the generated content
   - Add a featured image
   - Publish or save as draft

3. **Manage Your Blogs**
   - Navigate to "Manage Blogs" from sidebar
   - View all created blogs
   - Publish/unpublish blogs
   - Delete unwanted content

## 🔧 Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## 🚨 Troubleshooting

### Issue: Port 3000 is already in use
**Solution**: Either:
1. Stop the application using port 3000, or
2. Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3001, // Change to any available port
  open: true
}
```

### Issue: npm install fails
**Solution**:
1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm cache clean --force`
3. Run `npm install` again

### Issue: Blank white screen after login
**Solution**:
1. Open browser developer console (F12)
2. Check for errors
3. Clear browser cache and localStorage
4. Refresh the page

### Issue: AI features not working
**Note**: The AI service requires an Anthropic API key for production use. In demo mode:
- Title generation will use fallback templates
- Article generation will use sample content
- Image generation uses Unsplash placeholder service

## 📝 Configuration

### Enable Full AI Features
To enable full AI functionality, you need an Anthropic API key:

1. Get an API key from [Anthropic](https://www.anthropic.com)
2. Edit `src/services/aiService.js`
3. Add your API key to the headers:

```javascript
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'YOUR_API_KEY_HERE',
  'anthropic-version': '2023-06-01'
}
```

### Customize Styling
To change colors, fonts, or theme:

1. Edit `tailwind.config.js` for color schemes
2. Edit `src/index.css` for custom styles
3. Change Google Fonts import in `src/index.css`

## 🎨 Project Structure Overview

```
blog-admin-system/
├── src/
│   ├── components/        # Reusable UI components
│   ├── contexts/          # React contexts (Auth)
│   ├── pages/            # Main page components
│   ├── services/         # Business logic & API calls
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── public/               # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

## 💾 Data Storage

**Important**: This demo uses browser localStorage for data storage.

- All blogs are stored in `localStorage`
- Data persists between sessions
- Data is lost if browser cache is cleared
- Each browser has separate data

To clear all data:
1. Open browser developer tools (F12)
2. Go to Application/Storage tab
3. Clear localStorage
4. Refresh the page

## 🔐 Security Notes

This is a **demonstration project** with simplified security:

- Authentication uses hardcoded credentials
- No backend server (all data in browser)
- JWT tokens are simulated
- Not suitable for production without modifications

For production use:
- Implement real backend API
- Use proper authentication system
- Store data in a database
- Add server-side validation
- Implement rate limiting
- Use environment variables for secrets

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

Minimum browser requirements:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎓 Learning Resources

If you're new to the technologies used:

- **React**: [Official Tutorial](https://react.dev/learn)
- **Tailwind CSS**: [Documentation](https://tailwindcss.com/docs)
- **React Router**: [Tutorial](https://reactrouter.com/en/main/start/tutorial)
- **Vite**: [Getting Started](https://vitejs.dev/guide/)

## 📞 Need Help?

Common commands:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm install` - Install dependencies

For errors, check:
1. Console logs in browser (F12)
2. Terminal output where you ran `npm run dev`
3. README.md for additional information

## ✅ Verification Checklist

Before considering setup complete:
- [ ] Node.js installed and version verified
- [ ] Dependencies installed successfully
- [ ] Development server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Can login with demo credentials
- [ ] Dashboard loads successfully
- [ ] Can create a new blog
- [ ] Can view blogs in Manage Blogs page

---

**Congratulations!** 🎉 Your Blog Admin System is now running!
