# Empress Farms — Website

**Freshly Roasted, Royally Delicious.** · Est. 1991

---

## Files Included

```
empress-farms-website/
├── index.html        ← Main webpage
├── style.css         ← All styling
├── script.js         ← Interactivity (nav, tabs, scroll reveal)
└── images/
    ├── hero.png
    ├── arabica-beans-1.png
    ├── arabica-beans-2.jpg
    ├── arabica-powder-cup.png
    ├── arabica-powder-dark.png
    ├── robusta-roaster.png
    ├── robusta-hand.png
    ├── robusta-powder.png
    ├── robusta-jar.png
    ├── green-beans.png
    └── journey.png
```

---

## How to Deploy for FREE

### Option 1 — Netlify (Easiest, Recommended)
1. Go to **https://app.netlify.com**
2. Sign up free (use your Gmail/GitHub)
3. Click **"Add new site" → "Deploy manually"**
4. Drag and drop the entire `empress-farms-website` folder
5. Done! You get a free URL like `empress-farms.netlify.app`
6. Optionally connect a custom domain (e.g. `empressfarms.in`)

### Option 2 — GitHub Pages (Free + Version Control)
1. Create a free account at **https://github.com**
2. Click **"New Repository"** → name it `empress-farms`
3. Upload all files (maintain the folder structure)
4. Go to **Settings → Pages → Branch: main → Save**
5. Your site goes live at `yourusername.github.io/empress-farms`

### Option 3 — Vercel (Fast + Free)
1. Go to **https://vercel.com** and sign up
2. Click **"Add New Project"** → import from GitHub
3. Or use Vercel CLI: `npx vercel --prod` in the folder
4. Free URL: `empress-farms.vercel.app`

---

## Before Publishing — Checklist

- [ ] Update buy links with your actual Amazon/Flipkart storefront URLs
- [ ] Update prices if you want to display them
- [ ] Add your contact email or WhatsApp link in the footer
- [ ] Add social media links (Instagram, Facebook) if you have them
- [ ] Test on mobile before going live

## Updating Product Links

In `index.html`, search for these lines and replace with your actual store URLs:

```html
href="https://www.amazon.in/s?k=empress+farms+coffee"
href="https://www.flipkart.com/search?q=empress+farms+coffee"
```

Replace with your direct product page or storefront URLs.

---

Built with HTML, CSS & Vanilla JavaScript — no frameworks, no dependencies.
Works offline, loads fast, and deploys anywhere for free.
