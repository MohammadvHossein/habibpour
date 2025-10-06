# Data Scientist Portfolio Website

A beautiful, modern, and interactive personal portfolio website built with React, Vite, TailwindCSS, and Framer Motion. Features smooth scrolling, stunning animations, and a professional dark mode design with a blue color scheme.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, professional design with smooth animations
- 🌙 **Dark Mode** - Eye-friendly dark theme with blue accents
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎭 **Interactive Animations** - Powered by Framer Motion
- 📊 **Portfolio Showcase** - Display your data science projects
- 📝 **Blog Section** - Share your knowledge and insights
- 📧 **Contact Form** - Easy way for visitors to reach you
- 🚀 **Fast Performance** - Built with Vite for lightning-fast loading

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **Lucide React** - Beautiful & consistent icons

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:5173
   ```

## 🏗️ Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
personal-website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar with smooth scroll
│   │   ├── Hero.jsx          # Hero section with animations
│   │   ├── About.jsx         # About section with stats
│   │   ├── Skills.jsx        # Skills with progress bars
│   │   ├── Portfolio.jsx     # Project showcase with filters
│   │   ├── Blog.jsx          # Blog posts section
│   │   ├── Contact.jsx       # Contact form
│   │   └── Footer.jsx        # Footer with links
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change your name in line 45
   - Update social media links

2. **About Section** (`src/components/About.jsx`):
   - Modify your bio and journey
   - Update statistics (years of experience, projects, etc.)

3. **Skills Section** (`src/components/Skills.jsx`):
   - Add/remove skill categories
   - Update skill levels

4. **Portfolio Section** (`src/components/Portfolio.jsx`):
   - Add your projects with images, descriptions, and links
   - Update project categories

5. **Blog Section** (`src/components/Blog.jsx`):
   - Add your blog posts
   - Update images and links

6. **Contact Section** (`src/components/Contact.jsx`):
   - Update email, phone, and location
   - Configure form submission (currently logs to console)

### Color Scheme

The website uses a blue color scheme defined in `tailwind.config.js`. To change colors:

```javascript
colors: {
  primary: {
    // Modify these values for different shades
    500: '#3b82f6',  // Main blue
    600: '#2563eb',  // Darker blue
    // ... etc
  },
}
```

### Fonts

The default font is Inter. To change it, update the `body` styles in `src/index.css`.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Vite and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `dist`

## 📝 To-Do

- [ ] Update personal information (name, bio, contact details)
- [ ] Add your own projects to the portfolio
- [ ] Add your blog posts or remove the section
- [ ] Update social media links
- [ ] Add your resume/CV download link
- [ ] Configure contact form backend (e.g., EmailJS, Formspree)
- [ ] Add Google Analytics or similar tracking
- [ ] Optimize images for web
- [ ] Add SEO meta tags

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

If you have any questions or need help customizing the website, feel free to reach out!

---

**Built with ❤️ for Data Scientists**
