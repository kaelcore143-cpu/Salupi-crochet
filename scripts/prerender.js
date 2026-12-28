// Genera un HTML completo por página, el sitemap, el 404 y las redirecciones de URLs antiguas.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr')
const { render, paginas, tituloCompleto, SITE_URL, REDES, WA_NUMBER } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
const plantilla = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const archivo = (ruta) => path.join(dist, ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`)

function escribir(ruta, html) {
  fs.mkdirSync(path.dirname(archivo(ruta)), { recursive: true })
  fs.writeFileSync(archivo(ruta), html)
}

function esquema(p) {
  const grafo = [{
    '@type': 'Organization',
    '@id': `${SITE_URL}/#negocio`,
    name: 'Salupi Crochet',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo-192.png`,
    address: { '@type': 'PostalAddress', addressLocality: 'Medellín', addressRegion: 'Antioquia', addressCountry: 'CO' },
    sameAs: Object.values(REDES).filter(Boolean),
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${WA_NUMBER}`, areaServed: 'CO', availableLanguage: 'es' },
  }]
  if (p.ruta === '/') grafo.push({ '@type': 'WebSite', name: 'Salupi Crochet', url: `${SITE_URL}/`, inLanguage: 'es-CO' })
  if (p.nombre)
    grafo.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Inicio', '/'], ['Productos', '/catalogo'], [p.nombre, p.ruta]].map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + r })),
    })
  if (p.producto?.precio != null)
    grafo.push({
      '@type': 'Product',
      name: p.producto.nombre,
      description: p.producto.descripcion,
      image: SITE_URL + p.imagen,
      offers: { '@type': 'Offer', price: p.producto.precio, priceCurrency: 'COP', url: SITE_URL + p.ruta, availability: `https://schema.org/${p.producto.stock === 0 ? 'OutOfStock' : 'InStock'}` },
    })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c')
}

function pagina(p) {
  const url = SITE_URL + p.ruta
  const t = esc(tituloCompleto(p))
  const d = esc(p.description)
  const head = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<meta name="robots" content="${p.noindex ? 'noindex' : 'index,follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}${p.imagen || '/compartir.jpg'}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="es_CO" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${esquema(p)}</script>`,
  ].join('\n    ')
  return plantilla.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head).replace('<div id="root"></div>', () => `<div id="root">${render(p.ruta)}</div>`)
}

const todas = paginas()
for (const p of todas) escribir(p.ruta, pagina(p))

// URLs del catálogo anterior. Si un producto nuevo usa la misma URL, gana el producto.
const VIEJAS = {
  '/categoria/amigurumis': ['producto/arreglo-floral-con-muneco', 'producto/munecos-personalizados', 'producto/personajes', 'producto/coneja-rita', 'producto/peluches', 'producto/profesiones'],
  '/categoria/flores': ['producto/detalles-florales', 'producto/orquideas', 'producto/macetas', 'producto/ramos'],
  '/categoria/bebes': ['categoria/ropa-para-bebes', 'categoria/natalicios', 'producto/natalicio', 'producto/cubre-panal', 'producto/cubre-panal-floral', 'producto/vestido-bebe', 'producto/ropa-winnie-pooh', 'producto/ropa-mickey-mouse', 'producto/ropa-cerdito', 'producto/gorros'],
  '/categoria/grados': ['producto/graduacion', 'producto/diplomas', 'producto/detalles-grado'],
  '/categoria/hogar': ['producto/centro-de-mesa', 'producto/lamparas'],
  '/categoria/detalles': ['categoria/otros', 'producto/llavero'],
  '/categoria/insumos': ['producto/lana-premium', 'producto/set-de-ganchillos', 'producto/marcadores'],
}
for (const [destino, rutas] of Object.entries(VIEJAS))
  for (const r of rutas)
    if (!fs.existsSync(archivo(`/${r}`)))
      escribir(`/${r}`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Salupi Crochet</title><meta http-equiv="refresh" content="0; url=${destino}"><link rel="canonical" href="${SITE_URL}${destino}"></head><body><a href="${destino}">Ir a Salupi Crochet</a></body></html>`)

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${todas.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE_URL}${p.ruta}</loc></url>`).join('\n')}\n</urlset>\n`,
)
fs.rmSync(ssr, { recursive: true, force: true })
console.log(`${todas.length} páginas generadas`)
