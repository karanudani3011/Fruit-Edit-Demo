# The Fruit Edit — Website

React + Vite + Tailwind CSS v4 + GSAP (ScrollTrigger) + Framer Motion + Lenis.

## Run it
```
npm install
npm run dev
```
Open the printed localhost URL.

## Build for production
```
npm run build
```
Output goes to `dist/` — upload that folder to any static host (Vercel, Netlify, Hostinger, etc).

## Where to drop in real content
- Every card/box labeled "Client photo" or "Gallery photo" in `src/components/*.jsx` is a
  placeholder — replace the placeholder `<div>` with an `<img src="..." />` once you have
  final photos from the client.
- Fruit names/descriptions: `src/components/ExoticFruit.jsx`
- Cake list: `src/components/Cake.jsx`
- Bouquet list: `src/components/Bouquet.jsx`
- Address/phone/hours: `src/components/Contact.jsx`
- Colors and fonts: `src/index.css` (the `@theme` block at the top)

## Notes
- No cart / checkout — this is a static showcase site as requested.
- Contact form is front-end only (shows a confirmation state on submit). Wire it to
  a form service (e.g. Formspree) or a backend when ready to receive real messages.
- Google Map embed in Contact.jsx uses a text search query — swap in the exact
  place link from Google Maps for pinpoint accuracy.
