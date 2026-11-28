# AGENTS.md

## Project

Static marketing/content site for "Salupi Crochet" (handmade amigurumi shop).
Deployed via GitHub Pages from the repo root to `salupicrochet.com`
(`CNAME`, repo `kaelcore143-cpu/Salupi-crochet`, branch `main`). No build step,
no framework, no bundler.

## Commands

- No toolchain configured: no `package.json`, linter, formatter, typecheck, tests,
  or CI. There is nothing to run or fix automatically.
- Local preview: open `index.html` in a browser, or serve statically from the
  repo root (e.g. `python -m http.server 8000`).

## Structure

- `index.html` is the main single-page site. Sections are anchored via `id`
  (`#inicio`, `#productos`, `#personalizar`, `#historia`, `#vendidos`, `#ofertas`,
  `#galeria`, `#contacto`).
- Category pages (`amigurumis.html`, `bebes.html`, `flores.html`, `natalicios.html`,
  `otros.html`, `ropaparabebes.html`) are thin pages that link to the matching
  section on `index.html`.
- `styles.css` is the only active stylesheet. Do not edit
  `styles-backup.css` / `styles-new.css` or `index-backup.html` — they are archived.
- All JavaScript lives in inline `<script>` blocks inside the HTML pages (no external
  JS files). Cart + WhatsApp logic are duplicated per page.

## Conventions and gotchas

- Design system in force (visual refresh 2026): warm ivory background `#F6E8DF`, dusty rose accent `#EFC4C5`, vintage rose `#DFA6A5`, sage `#C7D0B5`, lavender `#D9CBE0`, beige `#B99B83`, typographic brown `#754536`; card tint `#FFF9F5`. Do not reintroduce the old palette (`#7a4b57`, `#5a3d47`, `#ff8fab`, `#ff6f91`, `#ffd9e2`).
- Fonts in force: Cormorant Garamond (headings/script accents), Montserrat Light (body/UI), Lora (secondary serif); Brittany Signature fallback to `'Brush Script MT', 'Segoe Script', cursive`. Old fonts (Caveat Brush, Mansalva, Indie Flower) are gone from active pages.
- Slogan: «Cuentos que cobran vida» (hero subtitle).
- Max two typefaces per design piece; max 1-2 decorative elements (flor/lana) per section.

## Backend and gotchas

- Cart state: `localStorage` key `salupi_carrito`; WhatsApp number `573052782134`
  (used in `wa.me` links).
- All asset paths (images, favicon) and font references are relative to the repo
  root; assets live flat in the root — do not move files without updating references.
- Fonts load from Google Fonts CDN (Caveat Brush, Mansalva, Indie Flower) via
  `<link>` tags in each page; custom fonts require internet, otherwise fallbacks apply.
- Site copy is in Spanish; keep UI text in Spanish.
- `ARCHIVOS_ELIMINADOS.txt` lists files removed in May 2026 — do not re-add or rename
  without checking with the user.
- `README.md` is effectively empty — don't rely on it for project context.
- Current working tree is not clean: `salupi-logo.PNG` is modified (binary change).
