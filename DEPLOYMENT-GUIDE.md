# VERDELIFE Website Deployment Guide

## 📋 Pre-Deployment Checklist

Before deploying your VERDELIFE website, make sure to:

### 1. Replace Product Image Placeholder
- [ ] Add your actual Oil Pulling product image
- [ ] Location: `/src/app/pages/Product.tsx` (search for "Product Image Placeholder")
- [ ] Recommended size: 800x800px or larger, square format
- [ ] Use high-quality PNG or JPG format

### 2. Update Social Media Links (When Ready)
- [ ] Add TikTok profile link in `/src/app/pages/Contact.tsx`
- [ ] Add Instagram profile link in `/src/app/pages/Contact.tsx`
- [ ] Add Facebook page link in `/src/app/pages/Contact.tsx`
- [ ] Update Footer component with actual social media links

### 3. Add Shopee Store Link
- [ ] Update Shopee button in `/src/app/pages/Product.tsx`
- [ ] Replace alert with actual Shopee store URL
- [ ] Test the link before going live

### 4. Verify Contact Information
- [ ] WhatsApp: +60 11-7255 2201 ✓
- [ ] Email: verdelife.fit@gmail.com ✓
- [ ] Location: Melaka, Malaysia ✓
- [ ] All WhatsApp links working correctly ✓

### 5. Update Domain Information
- [ ] Update all instances of `www.verdelife.fit` if using a different domain
- [ ] Check `/src/app/App.tsx` for meta tags
- [ ] Check `/public/sitemap.xml`
- [ ] Check all canonical URLs

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Optimized for React applications
- Automatic SSL certificate
- Global CDN for fast loading
- Free tier available
- Easy custom domain setup

**Steps:**
1. Create account at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your repository or upload the project
4. Vercel auto-detects React/Vite setup
5. Click "Deploy"
6. Done! Your site is live

**Custom Domain Setup:**
1. Go to your project settings
2. Click "Domains"
3. Add `www.verdelife.fit`
4. Follow DNS configuration instructions
5. Wait for DNS propagation (up to 48 hours)

---

### Option 2: Netlify (Alternative - Also Great)

**Steps:**
1. Create account at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Build your project first:
   ```bash
   npm run build
   ```
4. Drag and drop the `dist` folder to Netlify
5. Done!

**Custom Domain:**
1. Go to "Domain settings"
2. Add custom domain `www.verdelife.fit`
3. Configure DNS as instructed

---

### Option 3: GitHub Pages (Free Alternative)

**Steps:**
1. Push your code to GitHub
2. In repository settings, enable GitHub Pages
3. Select the `gh-pages` branch or `/docs` folder
4. Your site will be live at `username.github.io/repository`

**For Custom Domain:**
1. Add a `CNAME` file to `/public` with your domain
2. Configure DNS with your domain registrar
3. Point to GitHub Pages servers

---

## 🔧 Build Process

### Local Build Test
Before deploying, test the build locally:

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test the build (optional)
npx serve dist
```

Visit `http://localhost:3000` to test the production build.

### Build Settings for Hosting Platforms

**Build Command:**
```
npm run build
```

**Output Directory:**
```
dist
```

**Node Version:**
```
18.x or higher
```

---

## 📱 Post-Deployment Testing

After deployment, verify:

### Functionality Tests
- [ ] All pages load correctly (Home, About, Product, Philosophy, Contact)
- [ ] Navigation menu works on desktop and mobile
- [ ] WhatsApp buttons open correctly with pre-filled message
- [ ] Contact form submits (shows success message)
- [ ] All images load properly
- [ ] Responsive design works on mobile devices
- [ ] Smooth scrolling works
- [ ] Animations play correctly

### SEO Tests
- [ ] Page titles display correctly in browser tabs
- [ ] Meta descriptions are present (view page source)
- [ ] Favicon shows in browser tab
- [ ] Open Graph tags work (share link on Facebook/LinkedIn to test)
- [ ] Sitemap is accessible at `yoursite.com/sitemap.xml`
- [ ] Robots.txt is accessible at `yoursite.com/robots.txt`

### Performance Tests
- [ ] Pages load quickly (under 3 seconds)
- [ ] No console errors in browser developer tools
- [ ] Images are optimized and load fast
- [ ] Animations are smooth, not laggy

---

## 🌐 DNS Configuration

When setting up your custom domain `www.verdelife.fit`, you'll need to configure DNS records with your domain registrar.

### For Vercel:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### For Netlify:
```
Type: CNAME
Name: www
Value: [your-site].netlify.app
```

### For Root Domain:
```
Type: A
Name: @
Value: [IP address provided by your host]
```

**Note:** DNS changes can take 24-48 hours to propagate globally.

---

## 📊 Google Search Console Setup

To help Google index your site:

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (www.verdelife.fit)
3. Verify ownership (use HTML file or DNS record method)
4. Submit your sitemap: `https://www.verdelife.fit/sitemap.xml`
5. Monitor indexing and search performance

---

## 🔐 SSL Certificate

All recommended hosting platforms (Vercel, Netlify, GitHub Pages) provide free SSL certificates automatically. Your site will be served over HTTPS without any extra configuration.

---

## 📈 Analytics (Optional)

To track website visitors, consider adding:

### Google Analytics
1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Add tracking code to `/src/app/App.tsx` inside the `<Helmet>` component

### Alternative: Plausible Analytics
Privacy-friendly alternative to Google Analytics.

---

## 🆘 Troubleshooting

### Site Not Loading
- Check DNS configuration
- Verify build completed successfully
- Check browser console for errors

### Images Not Showing
- Verify image paths are correct
- Check if images are in the `/public` folder
- Clear browser cache and reload

### WhatsApp Links Not Working
- Verify phone number format: `601172552201`
- Test the link: `https://wa.me/601172552201`
- Check URL encoding for message text

### 404 Errors on Refresh
- Configure redirects/rewrites on your hosting platform
- For Vercel: Create `vercel.json` with rewrites
- For Netlify: Create `_redirects` file

---

## 📞 Need Help?

If you encounter any issues during deployment:

**Technical Support:**
- Check the README.md file
- Review error messages in build logs
- Contact your hosting platform's support

**VERDELIFE Contact:**
- Email: verdelife.fit@gmail.com
- WhatsApp: +60 11-7255 2201

---

## ✅ Launch Checklist

Final checks before announcing your website:

- [ ] All content is accurate and up-to-date
- [ ] Product image is high-quality and professional
- [ ] All links work (internal and external)
- [ ] Contact information is correct
- [ ] WhatsApp integration works
- [ ] Site is mobile-friendly
- [ ] SEO meta tags are complete
- [ ] Custom domain is configured
- [ ] SSL certificate is active (HTTPS)
- [ ] Site has been tested on multiple devices/browsers
- [ ] Google Search Console is set up
- [ ] Social media profiles are linked (when ready)

---

**Congratulations on launching the VERDELIFE website!** 🎉🌿

*Pure. Natural. Made in Malaysia.*
