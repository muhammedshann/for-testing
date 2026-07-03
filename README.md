# CRAV — Smashed Burgers (1:1 clone)

A faithful rebuild of cravburgers.shop — matched section-by-section against the
real site's layout, colours, fonts, and effects. Built with **Vite + React +
GSAP + Lenis**.

## Run

```bash
npm install
npm run dev      # http://localhost:5173 (or the port shown)
npm run build    # production build → dist/
```

## Sections (in order)

1. **Navbar** — red `CRAV` logo · red `Burgers` pill · `Menu ☰` that opens a full-screen overlay
2. **Hero (cream)** — "Top Classic", big burger with cartoon eyes, `SMASHED FRESH / BOLD FLAVOR / CRAV`, blob "Order Now", 3 image cards
3. **Experience (red)** — outlined `EXPERIENCE`, double burger with winged hands + googly eyes that track the cursor, "Bold Flavour", value stats
4. **Pure Quality (cream)** — ingredients (lettuce / tomato / cheese / patty) floating with scroll parallax
5. **Take Away (yellow)** — "A story in every bite" → pinned horizontal **city slider** (Berlin · London · New York · Sydney · Tokyo) with a drifting plane
6. **Feel It (cream)** — CTA image + blob "Order Now"
7. **Footer (dark)** — links + giant `CRAV`

Sections are joined by **wavy SVG dividers** (`Wave.jsx`) as the background
alternates cream → red → yellow.

## How the effects work

| Effect | Where |
| --- | --- |
| Inertia / smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) on the GSAP ticker — `src/App.jsx` |
| Scroll reveals + parallax | GSAP `ScrollTrigger` inside each section |
| Pinned horizontal city slider | `ScrollTrigger` pin + scrub — `src/components/Takeaway.jsx` |
| Cursor-tracking googly eyes | `mousemove` handler — `src/components/Experience.jsx` |
| Intro loader | `src/components/Preloader.jsx` (has a timer fallback so it can't hang) |
| Fonts | Modak (display) + Mouse Memoirs (UI) via Google Fonts — `index.html` |
| Palette | CSS variables at the top of `src/index.css` |

## Customising

- **Colours / fonts:** the `:root` block in `src/index.css`.
- **Copy & data:** the arrays inside each component (`CITIES`, `VALUES`, `CARDS`, …).
- **Images:** replace files in `public/img/` (keep the names, or update the `src` paths).

> ⚠️ The food photos in `public/img/` and the "CRAV" name/branding belong to the
> original site. Replace them with your own assets and brand before using this
> anywhere public or commercial. Body copy here is written fresh in the same style
> rather than copied verbatim.

# for-testing
