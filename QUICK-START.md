# VERDELIFE Website - Quick Start Guide

## 🚀 Get Your Website Live in 5 Steps

### Step 1: Update Product Image (5 minutes)
1. Open `/src/app/pages/Product.tsx`
2. Find "Product Image Placeholder"
3. Replace with your actual product photo
4. Save the file

### Step 2: Test Locally (2 minutes)
```bash
npm install
npm run build
```
Check for any errors. If build succeeds, you're ready!

### Step 3: Deploy to Vercel (3 minutes)
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "New Project"
3. Upload your project folder (or connect GitHub)
4. Click "Deploy"
5. ✅ Done! Your site is live!

### Step 4: Configure Domain (5 minutes)
1. In Vercel, go to your project settings
2. Click "Domains"
3. Add `www.verdelife.fit`
4. Follow the DNS instructions from Vercel
5. Wait for DNS propagation (up to 48 hours)

### Step 5: Add to Google (Optional - 5 minutes)
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your site
3. Verify ownership
4. Submit sitemap: `https://www.verdelife.fit/sitemap.xml`

---

## ✅ What You Get Out of the Box

### Complete Website
- ✅ Home page with hero and brand showcase
- ✅ About page with your story
- ✅ Product page with Oil Pulling details
- ✅ Philosophy page explaining your values
- ✅ Contact page with form and WhatsApp
- ✅ Professional navigation and footer

### WhatsApp Integration
- ✅ Working WhatsApp buttons
- ✅ Pre-filled messages
- ✅ Phone: +60 11-7255 2201

### SEO Optimized
- ✅ All meta tags configured
- ✅ Sitemap.xml ready
- ✅ Robots.txt configured
- ✅ Mobile-friendly design

### Fully Responsive
- ✅ Works on desktop
- ✅ Works on tablet
- ✅ Works on mobile

---

## 📝 Later Updates (When Ready)

### Add Shopee Link
**File:** `/src/app/pages/Product.tsx`

Find this code:
```javascript
onClick={() => alert('Shopee link will be added soon!')}
```

Replace with:
```javascript
onClick={() => window.open('YOUR_SHOPEE_LINK', '_blank')}
```

### Add Social Media Links
**File:** `/src/app/pages/Contact.tsx`

Replace the placeholder emojis with actual links when your social media profiles are ready.

---

## 🆘 Need Help?

### Common Issues

**Q: Site won't build**
A: Run `npm install` first, then `npm run build`

**Q: Images not showing**
A: Make sure images are in `/public` folder or using correct URLs

**Q: WhatsApp not working**
A: Verify the phone number format: `601172552201` (no + or spaces)

**Q: Domain not working**
A: DNS can take 24-48 hours. Be patient!

---

## 📞 Support

**Email:** verdelife.fit@gmail.com  
**WhatsApp:** +60 11-7255 2201

---

## 🎉 You're All Set!

Your professional VERDELIFE website is ready to launch. Just:
1. Add your product image
2. Deploy to Vercel
3. Configure your domain
4. Start promoting!

**Good luck with your natural wellness business!** 🌿

---

*For detailed instructions, see:*
- `README.md` - Full documentation
- `DEPLOYMENT-GUIDE.md` - Step-by-step deployment
- `FEATURES.md` - Complete feature list
