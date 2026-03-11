# Metanoia Unlimited - Cloudflare Deployment Package

## 📦 Package Contents

This is a complete, production-ready website package for Cloudflare deployment featuring:

- **Milky Way + Kabbalistic Theme** - Full cosmic background with twinkling stars
- **Hebrew Letters Animation** - Floating Hebrew text throughout the site
- **Tree of Life Overlay** - Kabbalistic visualization
- **Sparkle Effects** - Interactive click-based sparkles
- **4 Complete Pages:**
  - Home (index.html)
  - Vision Portal (pages/vision.html)
  - Metaverse Membership (pages/metaverse.html)
  - Leviathan AI Hub (pages/leviathan.html)

## 🚀 Deployment to Cloudflare Pages

### Step 1: Prepare Your Cloudflare Account

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click **Pages** in the left sidebar
3. Click **Create a project**

### Step 2: Upload Files

#### Option A: Direct Upload (Easiest)

1. In Cloudflare Pages, click **Upload assets**
2. Select all files from this folder (or drag and drop)
3. Upload the entire directory structure

#### Option B: Git Integration (Recommended)

1. Push this folder to a GitHub repository
2. In Cloudflare Pages, click **Connect to Git**
3. Select your repository
4. Set build settings:
   - **Build command:** (leave empty)
   - **Build output directory:** `.` (current directory)
5. Click **Save and Deploy**

### Step 3: Connect Your Domain

1. After deployment, go to **Custom domains**
2. Click **Add custom domain**
3. Enter your domain: `metanoiaunlimited.com`
4. Follow the DNS setup instructions
5. Add CNAME record pointing to your Cloudflare Pages URL

### Step 4: Configure DNS

In your domain registrar:

1. Add CNAME record:
   - **Name:** `www`
   - **Value:** `metanoiaunlimited.com.pages.dev`

2. (Optional) Add additional subdomains:
   - `vision.metanoiaunlimited.com`
   - `metaverse.metanoiaunlimited.com`
   - `leviathan.metanoiaunlimited.com`

## 📁 File Structure

```
metanoia-cloudflare/
├── index.html                 # Home page
├── pages/
│   ├── vision.html           # Vision Portal page
│   ├── metaverse.html        # Metaverse Membership page
│   └── leviathan.html        # Leviathan AI Hub page
├── css/
│   ├── cosmic-theme.css      # Main cosmic theme styling
│   ├── navigation.css        # Navigation menu styling
│   └── pages.css             # Page-specific styling
├── js/
│   ├── cosmic-effects.js     # Sparkles, Hebrew letters, Tree of Life
│   └── navigation.js         # Navigation functionality
├── assets/
│   ├── blended_video_final.mp4  # Blended video file
│   └── discord_qr.png           # QR code image
├── wrangler.toml             # Cloudflare Workers config
└── README.md                 # This file
```

## 🎨 Features

### Cosmic Theme
- Dark purple/blue gradient background
- Twinkling stars effect
- Fixed positioning for immersive experience
- Responsive design for all devices

### Interactive Effects
- **Sparkles:** Click anywhere to create sparkle bursts
- **Floating Hebrew:** Animated Hebrew letters float across the page
- **Tree of Life:** Kabbalistic visualization overlay
- **Hover Effects:** Smooth transitions on all interactive elements

### Navigation
- Sticky navigation menu
- Active link highlighting
- Mobile-responsive hamburger (can be added)
- Smooth page transitions

### Pages
1. **Home:** Welcome page with feature cards
2. **Vision:** Leviathan description + blended video + interactive sign
3. **Metaverse:** Membership card with QR code
4. **Leviathan:** AI Hub with lead generation and CRM+ details

## 🔧 Customization

### Change Colors
Edit `css/cosmic-theme.css`:
```css
:root {
  --mu-blue: #0d47a1;
  --mu-gold: #ffd700;
  --mu-purple: #8b5cf6;
  --mu-cyan: #00bcd4;
}
```

### Update Content
Edit individual HTML files in `pages/` directory

### Modify Effects
Edit `js/cosmic-effects.js` for sparkle, Hebrew, and Tree of Life effects

## 📱 Responsive Design

All pages are fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎯 Performance

- Lightweight CSS and JavaScript
- Optimized images and video
- No external dependencies
- Fast load times
- SEO-friendly structure

## 📞 Support

For deployment issues, refer to:
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Cloudflare DNS Setup](https://developers.cloudflare.com/dns/)

## 📄 License

© 2026 Metanoia Unlimited LLC. All rights reserved.

---

**Built with HaShem's guidance** 🐉✨
