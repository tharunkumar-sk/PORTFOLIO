# 🚀 Quick Start Guide

Get your portfolio running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Start Development Server

```bash
npm run dev
```

Your site will open at `http://localhost:3000`

## Step 3: Customize

### Update Personal Information

1. **Social Links** - `src/sections/Home.jsx` (lines 75-85)
   ```javascript
   href="https://github.com/YOUR_USERNAME"
   href="https://linkedin.com/in/YOUR_USERNAME"
   ```

2. **Email & Contact** - `src/sections/Contact.jsx` (lines 75-95)
   ```javascript
   url: 'mailto:YOUR_EMAIL@example.com'
   ```

3. **Projects** - `src/sections/Projects.jsx`
   - Update project descriptions
   - Add your GitHub repository links
   - Customize tech stacks

4. **Certificates** - `src/sections/Certificates.jsx`
   - Update certificate links to your Google Drive PDFs

### Optional: Setup Contact Form (EmailJS)

1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Get your Service ID, Template ID, and Public Key
3. Update `src/sections/Contact.jsx` (line 28-32):
   ```javascript
   await emailjs.sendForm(
     'YOUR_SERVICE_ID',
     'YOUR_TEMPLATE_ID',
     formRef.current,
     'YOUR_PUBLIC_KEY'
   );
   ```

## Step 4: Build & Test

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Step 5: Deploy

Choose your platform:

### Vercel (Easiest)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Click Deploy

### Netlify
1. Build: `npm run build`
2. Drag `dist` folder to [netlify.com](https://netlify.com)

### GitHub Pages
```bash
npm install -D gh-pages
npm run deploy
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed guides.

---

## 🎨 Color Customization

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#0ea5e9',    // Cyan
  secondary: '#a855f7',  // Purple
  accent: '#06b6d4',     // Accent cyan
}
```

---

## 📝 Common Commands

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
npm install       # Install dependencies
```

---

## ✅ Customization Checklist

- [ ] Update name and personal info
- [ ] Change social media links (GitHub, LinkedIn, Email)
- [ ] Update project descriptions and links
- [ ] Add your certificate links
- [ ] Configure EmailJS (optional)
- [ ] Customize colors (optional)
- [ ] Add resume PDF (optional)
- [ ] Test on mobile devices
- [ ] Deploy to hosting platform

---

## 🆘 Having Issues?

1. **Port already in use**: 
   - Change port in `vite.config.js`

2. **Build errors**: 
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **CSS warnings**: 
   - These are normal Tailwind warnings, ignore them

---

## 🎉 You're All Set!

Your portfolio is ready to impress! For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

**Live preview**: http://localhost:3000
