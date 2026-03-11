# Tharun Kumar S K - Portfolio Website

A modern, professional, and futuristic personal portfolio website built with React, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Responsive Design**: Fully mobile-responsive and optimized for all devices
- **Dark Theme**: Professional AI-inspired dark theme with neon cyan and purple accents
- **Glassmorphism UI**: Modern glass-effect cards and components
- **Smooth Animations**: Framer Motion powered animations throughout
- **Custom Cursor**: Interactive custom cursor with hover effects
- **Floating Navbar**: Pill-shaped navigation that follows scroll position
- **Dynamic Role Animation**: Auto-rotating role display in hero section
- **Interactive Sections**:
  - Home with animated background
  - About with education timeline
  - Projects showcase with tech stack tags
  - Skills with animated progress bars
  - Collapsible certificates grouped by organization
  - Achievements with CountUp animations
  - Contact form with EmailJS integration

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React CountUp** - Number animations
- **React Icons** - Icon library
- **EmailJS** - Contact form email service

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tharun-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure EmailJS (Optional)**
   
   To enable the contact form, sign up at [EmailJS](https://www.emailjs.com/) and replace the placeholders in `src/sections/Contact.jsx`:
   
   ```javascript
   await emailjs.sendForm(
     'YOUR_SERVICE_ID',    // Replace with your service ID
     'YOUR_TEMPLATE_ID',   // Replace with your template ID
     formRef.current,
     'YOUR_PUBLIC_KEY'     // Replace with your public key
   );
   ```

4. **Update personal information**
   
   Update social links and personal details in:
   - `src/sections/Home.jsx` - GitHub and LinkedIn links
   - `src/sections/Contact.jsx` - Email and social media handles
   - `src/sections/Projects.jsx` - Project GitHub links

## 🚀 Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## 🏗️ Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
tharun-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── CustomCursor.jsx
│   │   └── Navbar.jsx
│   ├── sections/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Certificates.jsx
│   │   ├── Achievements.jsx
│   │   ├── Resume.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: '#0ea5e9',
  secondary: '#a855f7',
  accent: '#06b6d4',
}
```

### Projects
Update project details in `src/sections/Projects.jsx`:
```javascript
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tags: ['Tech', 'Stack'],
    icons: [<Icon />],
    github: 'https://github.com/your-repo',
  },
  // Add more projects
];
```

### Skills
Modify skills and proficiency in `src/sections/Skills.jsx`:
```javascript
skills: [
  { name: 'Skill Name', icon: <Icon />, level: 90 },
  // Add more skills
]
```

### Certificates
Update certificates in `src/sections/Certificates.jsx`:
```javascript
certificates: [
  {
    title: 'Certificate Name',
    link: 'https://drive.google.com/your-link',
  },
]
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```
4. Run: `npm run deploy`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Lazy loading for images
- Optimized animations with Framer Motion
- Code splitting with Vite
- Minimal bundle size

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Tharun Kumar S K**
- B.Tech AI & Data Science Student
- Full Stack Developer & AI Enthusiast
- RMKCET (CGPA: 7.19)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from React Icons
- Animations powered by Framer Motion
- Built with ❤️ and React

---

**Note**: Remember to replace placeholder links and EmailJS credentials with your actual information before deploying!
