# CHROMA LUXE — Interactive 3D Crystal Beauty Atelier

Luxury beauty e-commerce showcase built with **scroll-driven 3D opening/drip film frames**, a **real 360° drag-to-spin studio turntable**, a **real-time WebGL selective chameleon color shader**, and **16 dark-studio 2K product photographs**.

## Highlights
- **Scroll-Driven 3D Hero Film (`150` WebP frames, `30 FPS`):** Smooth Apple/Sony-style scroll scrubbing from the closed octagonal crystal flacon to the lifted brush wand and glossy ruby teardrop drip.
- **Real 360° Drag-to-Spin Studio Turntable (`150` seamless frames):** Drag left/right (mouse or touch) with momentum to spin the real glass bottle 360° continuously.
- **Real-Time WebGL Chameleon Color Shader:** Switch smoothly across all 8 nail lacquer shades (`No. 01` → `No. 08`) while preserving matte-black caps, white softbox glass highlights, and brushed champagne-gold collars.
- **Open Brush & 2K Photo Modes:** Play the real opening/drip sequence in the selected shade or toggle directly to each shade's dedicated 2K portrait photograph.
- **Full 16-Product Atelier:** 8 Nail Lacquers + 8 Makeup Couture essentials with category filters, Quick View modal, Shopping Bag drawer (INR ₹ pricing, launch offer savings, `localStorage`), and Client & Wholesale Inquiry modal.
- **Ultra-Fast Build:** `~31 KB` JS bundle (`~10.7 KB` gzipped), Vite 6 + pure WebGL + zero heavy runtime bloat.

## Folder Structure
```text
.
├── index.html                  # App markup & sections
├── package.json                # Vite build scripts
├── vite.config.js              # Relative base ('./') for GitHub Pages / any host
├── src/
│   ├── main.js                 # App state, catalog, filters, bag, modals
│   ├── products.js             # Complete 16-product catalog data (INR pricing)
│   ├── scrollSequence.js       # Scroll-driven hero 150-frame canvas controller
│   ├── turntable360.js         # 360° drag-to-spin WebGL + chameleon shader engine
│   └── styles.css              # Dark obsidian + champagne-gold luxury UI
├── public/
│   ├── frames/                 # 150 hero opening/drip WebP frames + manifest.json
│   ├── turntable/              # 150 seamless 360° spin WebP frames + manifest.json
│   └── images/
│       ├── hero/               # 2K hero_start.webp & hero_end.webp
│       ├── nails/              # nail-1.webp ... nail-8.webp (2K studio portraits)
│       └── makeup/             # mk-1.webp ... mk-8.webp (2K studio portraits)
├── hero_transition.mp4         # Source 5s opening/drip clip
├── hero_turntable_360.mp4      # Source 5s seamless 360° orbit clip
├── extract_frames.py           # FFmpeg helper to re-extract WebP frames
├── START_SITE.bat              # One-click Windows local preview launcher
└── dist/                       # Pre-built production bundle ready to deploy
```

## Run Locally
```bash
npm install
npm run dev
```
Or double-click **`START_SITE.bat`** on Windows.

## Build & Deploy (GitHub Pages / Vercel / Netlify)
```bash
npm run build
```
- **GitHub Pages (Auto):** Push this repo to GitHub and enable **Settings → Pages → Source: GitHub Actions**. The included `.github/workflows/deploy.yml` builds and publishes automatically.
- **Vercel / Netlify:** Connect the repo with build command `npm run build` and output directory `dist`.

---
Portfolio project by **Gurdeep Film Production (GFP)**.
