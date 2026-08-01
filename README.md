# LIZKOT PLACE — Website Mockup

A sleek, professional, single-page landing website for **LIZKOT PLACE**, a Nigerian
interior decor brand based in **Akure, Ondo State**, specialising in home & office
decor, furniture and electronics.

> **Tagline:** *Where Spaces Come Alive.*
>
> **Based in:** 17 Oba Adesida Road, Akure, Ondo State, Nigeria
>
> **Currency:** All prices are displayed in Nigerian Naira (₦).

Built with **vanilla HTML, CSS and JavaScript** — no frameworks, no build step.
The only external dependencies are Google Fonts and Remix Icons (both via CDN).

---

## 📁 File Structure

```
lizkot-website/
├── index.html          # Full semantic single-page layout (9 sections)
├── css/
│   └── styles.css      # Design system + all styling (15 organised blocks)
├── js/
│   └── main.js         # All interactivity (9 required features + extras)
└── assets/
    └── images/         # 24 locally-hosted images (fully self-contained)
```

## 🚀 How to Run

No build steps, no server required. Either:

- **Double-click** `index.html`, or
- Run a local server (recommended):

```bash
cd lizkot-website
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🎨 Design System

| Token | Value |
|---|---|
| Primary background | `#F5F0EB` (warm off-white) |
| Accent / brand | `#8B4A2F` (terracotta) |
| Dark text | `#1A1A1A` |
| Secondary text | `#6B6B6B` |
| Footer / dark bg | `#1C1C1C` |
| Headings | `Cormorant Garamond` (serif) |
| Body / UI | `DM Sans` (sans-serif) |

Aesthetic: **minimal luxury** — generous whitespace, editorial grid layouts,
large serif typography, warm earthy tones, subtle animations.

## 🧩 Sections

1. **Navbar** — fixed, transparent → white on scroll, animated link underlines,
   hamburger → full-screen overlay menu on mobile
2. **Hero** — 55/45 split, auto-cycling 3-product slider (5s), floating product
   image with oversized "LIZKOT PLACE" watermark
3. **Explore Our Categories** — 6 interactive rows (thumbnails, counts,
   descriptions, GO TO STORE pills, subtle mouse parallax)
4. **Our Core Values** — 6 values with icons + two overlapping editorial images
5. **Featured Product Spotlight** — New Arrivals card cycling through 3 products
   with clickable dots + wishlist toggle
6. **Signature Projects** — horizontal scrollable portfolio (drag-to-scroll on
   desktop, native swipe on mobile), hover overlays + expand buttons
7. **Testimonials** — 2×2 grid of Nigerian customer reviews (Akure, Lagos,
   Abuja, Port Harcourt) + full-width "Uncover the Potential of Your Space" CTA banner
8. **Newsletter** — dark section with live email validation (error/success states)
9. **Footer** — 5-column dark footer, socials, legal links, copyright bar

## ⚙️ Functionality

- Navbar scroll state (>80px)
- Mobile menu with body scroll lock + Escape close
- Hero slider (auto-advance + prev/next, fade transitions)
- Featured slider with dot indicators
- Intersection-Observer scroll reveals with `data-delay` staggering
- Drag-to-scroll projects track (mouse) / native touch scroll
- Newsletter email validation (regex + inline errors + success state)
- Smooth scrolling with fixed-navbar offset (74px)
- Category-row thumbnail parallax
- Wishlist toggle, scroll-to-top button
- `prefers-reduced-motion` support + ARIA labels + focus-visible styles

## ✅ Quality

- Zero horizontal overflow at 390px / 768px / 900px / 1440px
- All 24 images load locally (no broken remote URLs)
- No console errors (verified in headless Chromium)
- All interactive states have hover/active/focus styles
- Color contrast tuned to WCAG AA
