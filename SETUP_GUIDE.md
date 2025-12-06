# Devansh Chawla - Portfolio Website

A minimalistic, responsive personal portfolio website showcasing software engineering projects and blog posts.

## 🚀 Quick Start

### Using Live Server (Recommended for Beginners)

1. Open the project in VS Code
2. Install the "Live Server" extension (already installed)
3. Right-click on `index.html`
4. Select "Open with Live Server"
5. Your browser will open at `http://localhost:5500`

### Using Advanced Toolchain (Node.js + Vite)

First, install Node.js if you haven't already:

```bash
# Ubuntu/Debian
sudo apt install nodejs npm

# macOS with Homebrew
brew install node

# Windows - Download from nodejs.org
```

Then set up the development environment:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
/
├── index.html              # Home page
├── styles/
│   └── main.css           # Main stylesheet (responsive, mobile-first)
├── scripts/
│   └── main.js            # Interactive features
├── projects/
│   └── index.html         # Projects showcase
├── blog/
│   ├── index.html         # Blog listing
│   └── posts/             # Individual blog posts
├── assets/
│   └── images/            # Images and media
└── .vscode/               # VS Code configuration
```

## ✨ Features

- **Fully Responsive** - Works on mobile, tablet, and desktop
- **Modern CSS** - CSS Grid, Flexbox, CSS Variables
- **Dark Mode Support** - Respects system preferences
- **Smooth Animations** - Intersection Observer API
- **SEO Friendly** - Semantic HTML and meta tags
- **Fast Loading** - Optimized and minimal dependencies
- **Accessible** - WCAG compliant

## 🛠️ Development Tools

### VS Code Extensions (Already Installed)

- **Live Server** - Local development server with auto-reload
- **Prettier** - Code formatting
- **Auto Rename Tag** - Rename paired HTML tags
- **CSS Peek** - Navigate to CSS definitions

### Optional Advanced Setup

Create a `package.json` file:

```json
{
  "name": "portfolio",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

Install Vite:

```bash
npm install
```

## 🎨 Customization

### Update Personal Information

1. **Edit `index.html`** - Update name, description, and links
2. **Edit contact info** - Update email and social media links
3. **Add your photo** - Place in `assets/images/` and update src

### Color Scheme

Edit CSS variables in `styles/main.css`:

```css
:root {
  --color-primary: #2563eb;       /* Main accent color */
  --color-primary-dark: #1e40af;  /* Hover states */
  --color-secondary: #64748b;     /* Secondary text */
  /* ... more variables */
}
```

### Add Projects

Edit `projects/index.html` and duplicate the project card template:

```html
<div class="project-card">
  <div class="project-image">
    <img src="../assets/images/your-project.jpg" alt="Project Name" />
  </div>
  <div class="project-content">
    <h3>Your Project Name</h3>
    <p>Project description...</p>
    <div class="project-tags">
      <span class="tag">Technology</span>
    </div>
    <div class="project-links">
      <a href="https://github.com/..." class="btn btn-secondary">View Code</a>
      <a href="https://..." class="btn btn-primary">Live Demo</a>
    </div>
  </div>
</div>
```

### Add Blog Posts

1. Create HTML files in `blog/posts/`
2. Add blog card in `blog/index.html`:

```html
<article class="blog-card">
  <div class="blog-meta">
    <time datetime="2025-12-05">December 5, 2025</time>
    <span class="blog-category">Category</span>
  </div>
  <h3>Your Post Title</h3>
  <p>Post excerpt...</p>
  <a href="posts/your-post.html" class="read-more">Read More →</a>
</article>
```

## 🚀 Deployment

### GitHub Pages (Automatic)

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select "main" branch as source
4. Your site will be live at `https://chawladevansh.github.io`

### Manual Deployment

Upload all files to any static hosting service:
- Netlify
- Vercel
- Cloudflare Pages
- Firebase Hosting

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

The site uses `clamp()` for fluid typography and scales beautifully across all devices.

## 🎯 Performance Tips

1. **Optimize images** - Use WebP format, compress images
2. **Lazy loading** - Add `loading="lazy"` to images
3. **Minify CSS/JS** - Use build tools for production
4. **Use CDN** - For faster global delivery

## 📝 To-Do

- [ ] Add your personal information
- [ ] Replace placeholder project cards
- [ ] Write your first blog post
- [ ] Add real images
- [ ] Update contact links
- [ ] Add favicon
- [ ] Set up analytics (optional)

## 🤝 Contributing

This is a personal portfolio, but feel free to fork and customize for your own use!

## 📄 License

MIT License - Feel free to use this template for your own portfolio.

---

**Built with ❤️ by Devansh Chawla**
