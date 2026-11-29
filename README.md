# Salupi Crochet

Tienda virtual (SPA) para Salupi Crochet, construida con la arquitectura de `apice-web`:
**Vite 5 + React 18 + React Router 6 + Tailwind CSS 3 + lucide-react**.
Checkout por WhatsApp. Catálogo en archivos de datos. Deploy automático a GitHub Pages.

Sitio: [salupicrochet.com](https://salupicrochet.com) · WhatsApp: `573052782134` · Instagram: `@salupicrochet`

## Comandos

```bash
npm install      # primera vez
npm run dev      # desarrollo → http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # previsualizar el build
```

**Publicar:** `git push` a `main` → `.github/workflows/deploy.yml` hace `npm ci` + `npm run build` + deploy a GitHub Pages.

## Estructura

- `src/data/` — **catálogo y contenido**: `products.js`, `categories.js`, `coupons.js`, `index.js` (capa de acceso a datos)
- `src/pages/` — rutas: `Home`, `Catalog`, `Search`, `ProductDetail`, `Offers`, `CartPage`, `About`, `Contact`, `NotFound`
- `src/components/` — `Navbar`, `Footer`, `SearchBar`, `ProductCard`, `Filters`, `CartDrawer`, `ReviewsSection`, `AddToCartButton`…
- `src/context/` — `CartContext` (carrito, localStorage `salupi_carrito`), `ReviewsContext` (reseñas, localStorage `salupi_resenas`)
- `src/hooks/` — `useSeo`, `useAsync`
- `src/utils/` — `format` (COP), `whatsapp`
- `public/` — imágenes (URLs planas), `CNAME`, `404.html` (SPA fallback), `favicon.svg`, `salupi-placeholder.svg`, `hero-pattern.svg`

## Imágenes

**Todas las imágenes propias van en `public/img/`** organizadas por carpetas (`bebes`, `coneja-rita`, `flores`, `grados`, `personajes`).
El manifiesto `src/data/gallery.js` lista todas las imágenes por carpeta.
Cada producto referencia sus imágenes por índice en `src/data/products.js` sin duplicados.
Sin foto válida se muestra `/salupi-placeholder.svg`.
Los logos de marca (`salupi-logo.jpeg`, `salupi-logo-rosado.jpg`, `salupi-icon.svg`) van en `public/`.
Se usa patrón SVG (`hero-pattern.svg`) como fondo del hero y footer.

## Añadir un producto

Agrega un objeto a `PRODUCTS` en `src/data/products.js`. Campos clave:
`id`, `slug`, `nombre`, `categoria`, `descripcion`, `precio` (COP entero, `null` → «Consultar precio»),
`precioAntes`, `imagenes[]` (sin duplicar con otros productos), `stock`, `destacado`, `oferta`, `personalizable`.

## Estética (refresh visual 2026)

Paleta en `tailwind.config.js`: fondo `#F6EBE1`, tarjetas `#FFFFFF`, acentos `#F1C7C3`/`#DCA49F`, salvia `#C2CBAD`, lavanda `#D1C5D9`, taupe `#B89981`, texto `#6D4334`.
Tipografías: Cormorant Garamond (títulos), Montserrat Light (cuerpo/UI), Lora (secundario), Brittany Signature (logo).
Slogan: «Cuentos que cobran vida». Máx. 2 tipografías por pieza; máx. 1–2 decoraciones por sección. No reintroducir paleta vieja.

## Características

- **Búsqueda con sugerencias** en tiempo real
- **Filtros y ordenamiento** por precio, nombre, novedades
- **Página de producto** con galería, reseñas y personalización
- **Carrito de compras** con cupones de descuento
- **Checkout por WhatsApp** con mensaje pre-armado
- **Categorías con iconos** (lucide-react)
- **Skeleton loading** y estados vacíos/error
- **100/100 Lighthouse** en accesibilidad, SEO y buenas prácticas
- **Responsive** (mobile/tablet/desktop)
- **Dark mode** disponible (toggle en navbar)

## Idioma

Textos en español. Checkout por WhatsApp. Cupón de oferta incluido: `SALUPI20`.

## Licencia de imágenes

Todas las imágenes son propiedad de Salupi Crochet. No usar sin autorización.
