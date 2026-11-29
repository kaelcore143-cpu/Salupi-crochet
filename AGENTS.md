# AGENTS.md

## Project

Single-seller e-commerce SPA for "Salupi Crochet" (handmade amigurumi shop).
Arquitectura clonada de `apice-web`. Deployed via GitHub Pages (Actions) from `main`
to `salupicrochet.com` (`public/CNAME`, repo `kaelcore143-cpu/Salupi-crochet`).

## Stack

- Vite 5 + React 18 + React Router 6 (SPA) + Tailwind CSS 3 + lucide-react
- Type: `"type": "module"`

## Commands

- `npm install` — install deps
- `npm run dev` — dev server `http://localhost:5173`
- `npm run build` — production build to `/dist`
- `npm run preview` — preview build
- No tests/linter configured. Deploy = push to `main` (`.github/workflows/deploy.yml`, Node 20).

On Windows, use `npm.cmd` if `npm.ps1` is blocked by execution policy.

## Structure

- `src/data/products.js` — product catalog (`PRODUCTS`); add products here
- `src/data/categories.js`, `src/data/coupons.js`, `src/data/index.js` — data layer; UI imports ONLY from `data/index.js`
- `src/pages/` — routes wired in `src/App.jsx`
- `src/components/`, `src/context/`, `src/hooks/`, `src/utils/`
- `public/` — flat URL static assets; `CNAME`, `404.html`, `favicon.svg`, `salupi-placeholder.svg`

## Conventions

- Cart `localStorage` key `salupi_carrito`; reviews `salupi_resenas`. WhatsApp number `573052782134`.
- Checkout is WhatsApp; no backend/payments.
- `precio` = integer COP or `null` ("Consultar precio"). No fabricated prices — leave `null` until confirmed.
- Spanish UI copy.
- **Images are NOT from the old repo.** New photos go in `public/` (flat URLs); `public/` is copied verbatim to `dist`.
- Do NOT use old palette (`#7a4b57`, `#5a3d47`, `#ff8fab`, `#ff6f91`, `#ffd9e2`).
- SPA on GitHub Pages needs `public/404.html` + restore script in `index.html`; `vite.config.js` `base: '/'`.
