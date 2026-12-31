// Trae los productos del CRM a la web.
//   npm run crm        actualiza la web en este computador
//   npm run publicar   actualiza, compila y la sube a salupicrochet.com
// El CRM de Salupi debe estar abierto. Otra dirección: CRM_URL=http://127.0.0.1:1234 npm run crm
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import sharp from 'sharp'
import { CATEGORIES } from '../src/data/categories.js'

const CRM = (process.env.CRM_URL || 'http://127.0.0.1:4740').replace(/\/+$/, '')
const DESTINO = 'src/data/products.js'
const FOTOS = 'public/fotos/crm'
// Se publica con la web: sirve para saber cuándo el cambio ya está en línea
const VERSION = 'public/crm-version.txt'
const publicar = process.argv.includes('--publicar')
const vaciar = process.argv.includes('--vaciar')

const salir = (texto) => {
  console.error(texto)
  process.exit(1)
}
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const sinTildes = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const aSlug = (s) => sinTildes(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'producto'

async function pedir(ruta) {
  let res
  try {
    res = await fetch(CRM + ruta)
  } catch {
    salir(`No pude conectar con el CRM en ${CRM}. Ábrelo y vuelve a intentar.`)
  }
  if (!res.ok) salir(`El CRM respondió ${res.status} en ${ruta}.`)
  return res
}

if (publicar) {
  if (git('branch', '--show-current') !== 'main') salir('Para publicar debes estar en la rama main.')
  git('pull', '--rebase', '--autostash')
}

const catalogo = await (await pedir('/catalog.json')).json()
if (!Array.isArray(catalogo.cards)) salir('Eso no parece el catálogo del CRM.')
if (catalogo.cards.some((c) => c.priceMinor === undefined)) salir(`El CRM en ${CRM} no es el de Salupi (le faltan datos de tienda).`)

// Quedar vacía solo vale si todo lo que hay en la web se eliminó a propósito en el CRM
const actuales = [...fs.readFileSync(DESTINO, 'utf8').matchAll(/"id": ("(?:[^"\\]|\\.)*")/g)].map((m) => JSON.parse(m[1]))
const eliminados = new Set(catalogo.eliminados || [])
if (!catalogo.cards.length && !actuales.every((id) => eliminados.has(id)) && !vaciar) {
  salir('El CRM no tiene productos visibles y la web sí. No cambié nada. Si quieres dejarla vacía: npm run crm -- --vaciar')
}

fs.mkdirSync(FOTOS, { recursive: true })
const usadas = new Set()
const slugs = new Set()
const productos = []

for (const card of catalogo.cards) {
  const categoria = CATEGORIES.find((c) => sinTildes(c.nombre) === sinTildes(card.category))
  if (!categoria) salir(`"${card.name}" tiene una categoría que la web no conoce: "${card.category}".`)

  // El slug es la dirección de la página: se repite igual en cada publicación
  let slug = aSlug(card.name)
  if (slugs.has(slug)) slug = `${slug}-${aSlug(card.sku)}`
  slugs.add(slug)

  const imagenes = []
  for (const id of card.images) {
    const nombre = `${createHash('sha256').update(id).digest('hex').slice(0, 16)}.webp`
    const archivo = path.join(FOTOS, nombre)
    if (!fs.existsSync(archivo)) {
      const bytes = Buffer.from(await (await pedir(`/public-asset/${id}.jpg`)).arrayBuffer())
      await sharp(bytes).rotate().resize({ width: 960, withoutEnlargement: true }).webp({ quality: 78 }).toFile(archivo)
    }
    usadas.add(nombre)
    imagenes.push(`/fotos/crm/${nombre}`)
  }

  productos.push({
    id: card.sku,
    slug,
    nombre: card.name,
    categoria: categoria.id,
    descripcion: card.description,
    precio: card.priceMinor > 0 ? card.priceMinor : null,
    imagenes,
    destacado: card.featured,
    personalizable: card.custom,
  })
}

for (const nombre of fs.readdirSync(FOTOS)) if (!usadas.has(nombre)) fs.rmSync(path.join(FOTOS, nombre))

fs.writeFileSync(
  DESTINO,
  `// Archivo generado desde el CRM (npm run crm). No lo edites a mano: se reemplaza.
export const PRODUCTS = ${productos.length ? JSON.stringify(productos, null, 2) : '[]'}

export const PLACEHOLDER_IMAGE = '/salupi-placeholder.svg'
`,
)
fs.writeFileSync(VERSION, createHash('sha256').update(fs.readFileSync(DESTINO)).digest('hex'))
console.log(`${productos.length} producto(s) traídos del CRM.`)

if (publicar) {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
  execFileSync(npm, ['run', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' })
  const rutas = [DESTINO, VERSION, FOTOS].filter((r) => fs.existsSync(r) && (r !== FOTOS || usadas.size || git('ls-files', r)))
  git('add', '-A', '--', ...rutas)
  if (git('diff', '--cached', '--name-only')) git('commit', '-m', 'Actualiza el catálogo desde el CRM', '--', ...rutas)
  // También reintenta lo que quedó sin subir (por ejemplo, si no había internet)
  if (git('rev-list', '--count', '@{u}..HEAD') === '0') {
    console.log('No hay cambios que publicar.')
  } else {
    git('push')
    console.log('Enviado. En unos minutos se verá en salupicrochet.com.')
  }
}
