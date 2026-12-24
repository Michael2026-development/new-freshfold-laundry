# Freshfold Laundry

A calm, modern laundry studio website with scroll-driven GSAP motion, five colour themes and a responsive layout.

## Quick start

Open `index.html` directly in a browser, or run a local server:

```bash
npm run dev      # http://127.0.0.1:5173
npm run build    # inlines CSS + JS into dist/index.html
npm run preview  # serves dist/
```

No `npm install` is required — the dev server and build script use Node's standard library, and GSAP / ScrollTrigger / SplitText / Lenis load from jsDelivr.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SVG sprite, font/CDN links and asset includes |
| `styles/01-tokens.css` | Design tokens, reset, typography, button system |
| `styles/02-header-hero.css` | Sticky header, hero arch window, chips, floating vectors |
| `styles/03-sections.css` | Services, care tags, pricing, booking, footer and all section styles |
| `styles/04-motion.css` | `.motion`-gated transitions, keyframes and reveal states |
| `styles/05-themes.css` | Linen, Dark, Ocean, Blossom and Sand themes |
| `scripts/00-core.js` | Shared DOM helpers (`$`, `$$`, `each`, `pad2`, `gaze`) on `window.FF` |
| `scripts/10-interactions.js` | Theme picker, mobile nav, accordions, care strips, before/after slider, booking |
| `scripts/20-motion-core.js` | GSAP / ScrollTrigger / SplitText / Lenis setup and shared animation helpers |
| `scripts/30-motion-hero.js` | Hero timeline, velocity marquee, statement ribbon, pinned services track |
| `scripts/40-motion-bands.js` | Walking & surfing illustrated bands, text reveals, stain demo |
| `scripts/50-motion-sections.js` | First visit, results counters, swinging care tags, rope, reviews, receipts, footer |
| `scripts/90-bootstrap.js` | Refreshes ScrollTrigger once fonts and images have loaded |
| `tools/serve.mjs` | Zero-dependency static dev server |
| `tools/build.mjs` | Produces the portable single-file build `dist/index.html` |
| `favicon.svg` | Brand mark |

## Motion architecture

The site is intentionally built with modular vanilla JavaScript rather than a React component tree: the animation system uses GSAP `ScrollTrigger`, `SplitText`, `containerAnimation`, `gsap.matchMedia` and Lenis directly against stable DOM nodes and `data-*` hooks. Keeping the markup semantic and the scripts in load-ordered modules preserves exact animation timing without a framework reconciliation layer.

- `html.motion` gates all scroll animations and is removed when `prefers-reduced-motion: reduce` is set or if GSAP fails to load.
- `window.FF` exposes the shared helpers that each motion module consumes.
- `[data-htrack]` measures one `distance` on `refreshInit`, shares it between the pin length, the `x` tween and the counter, and clamps `x` so the last service card stays in view.
