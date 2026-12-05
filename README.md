# Loop & Knot (React)

Crochet accessories site: peach theme, loading screen, a teddy wound from thread as you scroll (and unravelled as you scroll back), and 3D product cards. Built with Vite, React 18, three.js r128 and GSAP ScrollTrigger.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```

## Deploy to Vercel
Push to GitHub and import the repo in Vercel (framework: Vite, build `npm run build`, output `dist`), or run `npx vercel` in this folder.

## Edit your content
All text, prices, contact details, products, FAQ and reviews are in `src/data/content.js`. Replace every `[BRACKET]` placeholder.
- 3D models: `src/three/pieces.js` (product cards) and `src/three/teddy.js` (hero teddy).
- Flat illustrations (shown while loading or without WebGL): `src/components/ProductArt.jsx`.
- Colours and layout: `src/styles.css` (tokens at the top).
