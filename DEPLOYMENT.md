# 🚀 Deployment Guide - Tharun Kumar Portfolio

Complete guide for deploying your portfolio to various hosting platforms.

## 📋 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update all personal information (name, email, social links)
- [ ] Replace placeholder GitHub/LinkedIn URLs
- [ ] Configure EmailJS credentials (if using contact form)
- [ ] Add your actual project links and descriptions
- [ ] Update certificate links to your Google Drive
- [ ] Test locally: `npm run dev`
- [ ] Build successfully: `npm run build`
- [ ] Review the production build: `npm run preview`

---

## 1️⃣ Vercel Deployment (Recommended)

Vercel offers the best experience for React/Vite apps with automatic deployments.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/tharun-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

3. **Configure Environment Variables** (Optional)
   - Go to Project Settings → Environment Variables
   - Add EmailJS credentials if needed

### Automatic Deployments:
- Every push to `main` triggers automatic deployment
- Preview deployments for pull requests

---

## 2️⃣ Netlify Deployment

### Method 1: Drag and Drop

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Done! Your site is live

### Method 2: Git Integration

1. **Push to GitHub** (same as Vercel)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

### Custom Domain:
- Go to Site Settings → Domain Management
- Add your custom domain

---

## 3️⃣ GitHub Pages Deployment

### Setup:

1. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/tharun-portfolio/', // Replace with your repo name
     server: {
       port: 3000,
       open: true
     }
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `gh-pages`
   - Save

Your site will be live at: `https://yourusername.github.io/tharun-portfolio/`

---

## 4️⃣ Firebase Hosting

### Setup:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   
   Configuration:
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub deployment: `No`

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## 5️⃣ Render Deployment

### Steps:

1. **Push to GitHub**

2. **Create New Static Site on Render**
   - Go to [render.com](https://render.com)
   - Click "New" → "Static Site"
   - Connect your repository
   - Settings:
     - **Build Command**: `npm run build`
     - **Publish Directory**: `dist`
   - Click "Create Static Site"

---

## 🔧 Environment Variables Setup

If you're using EmailJS for the contact form:

### 1. Get EmailJS Credentials

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create a new email service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Service ID, Template ID, and Public Key

### 2. Update Code

Replace in `src/sections/Contact.jsx`:

```javascript
await emailjs.sendForm(
  'service_abc1234',     // Your Service ID
  'template_xyz5678',    // Your Template ID
  formRef.current,
  'user_pqr9012'        // Your Public Key
);
```

### 3. Set Environment Variables (Platform-specific)

**Vercel/Netlify:**
- Add in project settings → Environment Variables
- Use prefix `VITE_` for variables: `VITE_EMAILJS_SERVICE_ID`

**Local Development:**
```bash
cp .env.example .env
# Edit .env with your credentials
```

---

## 🎨 Customization Before Deployment

### Update Personal Info:

**Home Section** (`src/sections/Home.jsx`):
```javascript
// Line 75-85: Update social links
<a href="https://github.com/yourusername" ...>
<a href="https://linkedin.com/in/yourusername" ...>
```

**Contact Section** (`src/sections/Contact.jsx`):
```javascript
// Line 75-95: Update social links and email
url: 'https://linkedin.com/in/yourusername'
url: 'mailto:your.email@example.com'
```

**Projects Section** (`src/sections/Projects.jsx`):
```javascript
// Line 10-35: Update project GitHub links
github: 'https://github.com/yourusername/project-repo'
```

**Certificates Section** (`src/sections/Certificates.jsx`):
```javascript
// Update Google Drive links to your certificates
link: 'https://drive.google.com/your-certificate-link'
```

---

## 🔍 SEO Optimization

Already included in `index.html`:
- Meta description
- Meta keywords
- Author tag
- Proper title

### Add More (Optional):

```html
<!-- Open Graph Tags -->
<meta property="og:title" content="Tharun Kumar S K - Portfolio" />
<meta property="og:description" content="Full Stack Developer & AI Engineer" />
<meta property="og:image" content="/preview.jpg" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tharun Kumar S K" />
```

---

## 📊 Performance Tips

1. **Optimize Images**: Use WebP format for images
2. **Lazy Loading**: Already implemented with Framer Motion
3. **Bundle Analysis**: 
   ```bash
   npm run build -- --mode analyze
   ```

---

## 🐛 Troubleshooting

### Build Errors:

**Issue**: Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue**: CSS errors
- These are just warnings from Tailwind directives
- Won't affect production build

### Deployment Issues:

**404 on Refresh** (SPA routing):
- Add `_redirects` file for Netlify:
  ```
  /*    /index.html   200
  ```
- Vercel handles this automatically

**Environment Variables Not Working**:
- Ensure variables start with `VITE_`
- Restart dev server after changing `.env`

---

## 📱 Testing Checklist

Before going live:

- [ ] Test on Chrome, Firefox, Safari
- [ ] Test on mobile devices
- [ ] Test all navigation links
- [ ] Test contact form (if EmailJS configured)
- [ ] Verify all external links open in new tab
- [ ] Check animations on different screen sizes
- [ ] Test performance with Lighthouse
- [ ] Verify SEO meta tags

---

## 🎉 Post-Deployment

1. **Add Custom Domain** (Optional)
   - Buy domain from Namecheap, GoDaddy, etc.
   - Point to your hosting provider
   - Configure SSL (automatic on Vercel/Netlify)

2. **Google Analytics** (Optional)
   - Add tracking code to `index.html`

3. **Share Your Portfolio**
   - Add to LinkedIn profile
   - Include in resume
   - Share on social media

---

## 🆘 Need Help?

- **Vite Issues**: [Vite Documentation](https://vitejs.dev/)
- **React Issues**: [React Documentation](https://react.dev/)
- **Tailwind Issues**: [Tailwind Docs](https://tailwindcss.com/)
- **Deployment Issues**: Check platform-specific documentation

---

**Congratulations! Your portfolio is now live! 🎊**

Remember to keep it updated with new projects, skills, and achievements!
