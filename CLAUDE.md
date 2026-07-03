# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A pixel-faithful clone of **cravburgers.shop**, rebranded to **"Burger Point"**. A single-page, scroll-driven marketing site. There is no backend, router, or tests — it's one long animated page. Note: many comments and asset alt-text still say "CRAV" (the original brand); the visible brand text is "Burger Point". **`README.md` is stale — it describes an earlier build** (brand "CRAV", a `Wave.jsx` divider that is now `Jelly.jsx`, a "pinned horizontal city slider" that is now the flight-path map, and it predates the Menu / WorldMap / LocationMap / chef-video sections). Trust this file and the source over the README for structure.

## Commands

```bash
npm run dev      # Vite dev server (default http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # serve the built dist/
```

There is **no lint or test setup**. Verify changes visually (see below).

## Stack

Vite + React 18 (no router) · **Tailwind v4** via `@tailwindcss/vite` · GSAP (ScrollTrigger, MotionPathPlugin, InertiaPlugin) · Lenis smooth scroll · Leaflet (real map in `WorldMap`).

## Architecture

- **`src/App.jsx`** is the whole composition: it renders every section in order inside `<main>`, owns the `ready` state (flipped by `Preloader.onDone`), and wires **Lenis → `gsap.ticker` → `ScrollTrigger.update`**. ScrollTrigger is `refresh()`-ed once `ready` is true (after the preloader). Each section is a self-contained component in `src/components/` that sets up its own GSAP animations in a `useEffect`/`useLayoutEffect` wrapped in `gsap.context(...)` and reverted on cleanup.
- **Styling is Tailwind v4 with no `tailwind.config`.** Design tokens live in the `@theme` block at the top of **`src/index.css`** as `--color-*` / `--font-*` vars (`beige`, `red`, `mustard`, `mustard-dark`; fonts Modak + Mouse Memoirs loaded in `index.html`). Custom site-specific utilities are defined there with `@utility` — notably the **`text-stroke*`** (white outlined text via `-webkit-text-stroke`), the `text40/text60/heading180/heading300/heading600` type scales, and `self` (section padding). Add new design utilities the same way.
- **Everything is sized in `vw`**, not rem/px. The single breakpoint is `max-md` (48rem) and mobile gets its own `vw` values (often in the `@media (max-width: 47.99rem)` block in `index.css`). Match this when adding layout.

## Conventions that matter

- **Scroll-reveal pattern:** prefer `ScrollTrigger.create({ trigger, start, once: true, onEnter: () => gsap.to(...) })` (as in `PopText.jsx`, `FadeText.jsx`, `Menu.jsx`). Plain `gsap.from(el, { ..., scrollTrigger })` has intermittently failed to fire for sections added late in the page — don't rely on it for reveals.
- **Shared animation helpers:** `PopText` (word-by-word pop-in for headings, splits on `\n`), `FadeText` (fade-up for body copy), and `Eyebrow` (pop-in for the small kicker labels above each headline — use it for every section eyebrow). For interactivity, `src/hooks/useMagnetic.js` gives a cursor-follow "magnetic" pull (used on nav pills, `BlobButton`, Get Directions); it owns the element's `transform`, so any element using it must NOT also drive transform via CSS hover (use `transition-colors`, not `transition-all`, and drop `hover:scale-*`). Reuse these instead of re-implementing.
- **Separate transform owners for stacked GSAP effects:** when one element needs reveal + hover-tilt + scroll-parallax, nest wrappers so each transform lives on its own node (e.g. Menu `MenuCard`: `.menu-cell` = scroll-parallax `y`, `.menu-card` = reveal + 3D tilt; About `TiltCard`, Sticker, Hero burger, Ingredients `.float-inner` all follow this). It also keeps `overflow-hidden` cards from showing gaps when their content parallaxes — parallax the outer grid cell, never the clipped content.
- **`hover: none` guard:** cursor-driven effects (magnetic, mouse parallax) early-return on `window.matchMedia('(hover: none)').matches` so they don't misfire on touch.
- **`Takeaway.jsx` (the flight-map section) is a verbatim port of the original site's GSAP code** — do not "improve" it. The plane rides the dashed SVG path via `gsap.to(plane, { motionPath: { path, align: path, alignOrigin:[.5,.5], autoRotate:-90 }, ease:'none', scrollTrigger:{ trigger, start:'-10% top', end:'75%', scrub:1, invalidateOnRefresh:true } })`. Critically, the path `<svg>` uses the **default `preserveAspectRatio` (meet)** — setting it to `"none"` breaks alignment and lets the line bleed past the section. City cards pop in at progress thresholds `[.14,.28,.5,.68,.91]` and have an InertiaPlugin "throw" on mouse-move.
- **Transparent chef video (Menu):** the chef "peeking from the wall" is a background-removed clip in `public/video/`. It ships as `chef.webm` (VP9 **alpha** — Chrome/Firefox/Edge) with `chef.png` as the `<video poster>` **Safari fallback** (Safari can't decode VP9 alpha, so the transparent PNG shows instead). Playback is gated to the viewport (ScrollTrigger `onEnter`/`onLeave` `play()`/`pause()`), not left autoplaying. HEVC-with-alpha was attempted for Safari but VideoToolbox wouldn't finalize it on this machine — hence the poster fallback.
- **Assets** live in `public/img/` (and `public/img/menu/` for the menu burger photos, `public/video/` for the chef clip), referenced as absolute paths like `/img/plane.png`.

## Verifying changes (important)

The in-editor preview screenshot tool does **not** reflect Lenis's scrolled position — it renders as if at scroll 0. Two ways around it:

1. Append **`?nosmooth`** to the URL — `App.jsx` then skips Lenis so native scroll (and headless screenshots) work.
2. Use **`node shot.mjs [url]`** — drives the system Chrome via `puppeteer-core`, scrolls the whole page to fire reveals, and writes full-page + per-section screenshots. It defaults to `http://localhost:5473/?nosmooth`, so pass the actual dev URL, e.g. `node shot.mjs http://localhost:5173/?nosmooth`.

`shot.mjs` hardcodes the macOS Chrome path (`/Applications/Google Chrome.app/...`).
