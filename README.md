# Aditya Shukla — 3D Portfolio

An immersive, scroll-reactive 3D portfolio built with **React Three Fiber**. As you
scroll, 16,000 particles morph through six forms (galaxy → planet → wave → DNA helix →
torus → supernova), the whole scene recolors per section, and a full-screen dust field
streams past for a "flying through space" feel.

## Tech

- [Vite](https://vitejs.dev/) + React 18
- [@react-three/fiber](https://github.com/pmndrs/react-three-fiber) + [drei](https://github.com/pmndrs/drei)
- [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) (bloom, chromatic aberration, vignette)
- [framer-motion](https://www.framer.com/motion/) for scroll reveals
- Custom GLSL shaders for the particle systems

## Features

- 🌀 Scroll-driven particle morphing between six shapes
- 🌌 Full-screen warp-through-space dust field
- 🎨 Per-section color theming (background, fog, UI accents)
- 🖱️ Cursor parallax + particles that flee from your cursor
- ✨ Bloom + chromatic aberration post-processing
- 🧭 Animated side-dot navigation + live section counter

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (e.g. http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Edit your content

All copy lives in [`src/data.js`](src/data.js). Visual tuning:

- Particle shapes / colors: [`src/components/ShapeField.jsx`](src/components/ShapeField.jsx)
- Space dust: [`src/components/Dust.jsx`](src/components/Dust.jsx)
- Camera, bloom, background: [`src/components/Scene.jsx`](src/components/Scene.jsx)
- Color theme: CSS variables at the top of [`src/index.css`](src/index.css)
