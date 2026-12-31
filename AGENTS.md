# AGENTS.md

## Proyecto

Tienda de Salupi Crochet (tejidos hechos a mano). El pedido se cierra por WhatsApp; no hay pagos ni backend.
Se publica en `salupicrochet.com` con GitHub Pages al hacer push a `main`.
Los productos vienen del CRM de Salupi: `npm run publicar` regenera `src/data/products.js` y `public/fotos/crm/` (no editarlos a mano).
Datos confirmados: Medellín, pedidos en 3 a 5 días, pago por transferencia, precio fijo salvo personalizados.

## Stack y comandos

Vite 5 + React 18 + React Router 6 + Tailwind 3. Al compilar se genera un HTML por página (`scripts/prerender.js`).

- `npm install` / `npm run dev` / `npm run build` (en Windows, `npm.cmd` si PowerShell bloquea `npm`)
- `npm run foto -- "Flores/original.jpg" id-de-foto`: crea versiones livianas en `public/fotos/`

## Estructura

- `src/data/products.js`: catálogo, con un ejemplo comentado. `destacado: true` lo muestra en la portada.
- `src/data/categories.js`: categorías, textos y título para Google.
- `src/data/trabajos.js`: galería de trabajos hechos (no son productos: sin precio ni carrito).
- `src/data/preguntas.js`: preguntas frecuentes, con datos confirmados.
- `src/data/negocio.js`: enlaces de redes; una red sin enlace no se muestra.
- `src/data/seo.js`: título y descripción de cada página.
- `public/piezas/`: recortes decorativos de trabajos reales (insumos y ovillo son ilustraciones).

## Reglas

- No inventar productos, precios, reseñas ni descuentos. `precio: null` muestra "Consultar precio".
- Las fotos originales pesan 2-4 MB: nunca copiarlas a `public/`, usar `npm run foto`.
- Carrito en `localStorage` `salupi_carrito`; reseñas en `salupi_resenas`. WhatsApp `573052782134`.
- Textos en español, tuteo.
