// Capa de acceso a datos. La UI consume SOLO esto; la fuente (archivos, CMS,
// backend) puede cambiar sin tocar los componentes.
import { PRODUCTS, PLACEHOLDER_IMAGE } from './products'
import { CATEGORIES, TOP_LEVEL_CATEGORIES, getCategory } from './categories'
import { COUPONS, findCoupon } from './coupons'

export { CATEGORIES, TOP_LEVEL_CATEGORIES, getCategory, COUPONS, findCoupon, PLACEHOLDER_IMAGE }

// ---------- utilidades de texto ----------
export function normalize(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function productImage(product, index = 0) {
  const imgs = product?.imagenes
  if (imgs && imgs.length > 0) return imgs[Math.min(index, imgs.length - 1)] || PLACEHOLDER_IMAGE
  return PLACEHOLDER_IMAGE
}

export function isOnSale(product) {
  return product.precio != null && product.precioAntes != null && product.precioAntes > product.precio
}

export function discountPct(product) {
  if (!isOnSale(product)) return 0
  return Math.round(((product.precioAntes - product.precio) / product.precioAntes) * 100)
}

// ---------- consultas ----------
export function getAllProducts() {
  return PRODUCTS
}

// versión async (misma fuente local) para hooks con estado de carga/skeleton
export async function loadProducts(categoryId) {
  const all = getAllProducts()
  return categoryId ? getByCategory(categoryId) : all
}

export function getProduct(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null
}

export function getFeatured(limit = 4) {
  return PRODUCTS.filter((p) => p.destacado).slice(0, limit)
}

export function getOnSale(limit) {
  const sale = PRODUCTS.filter((p) => p.oferta || isOnSale(p))
  return limit ? sale.slice(0, limit) : sale
}

export function getByCategory(categoryId) {
  if (categoryId === 'ropa-para-bebes') return PRODUCTS.filter((p) => p.subcategoria === 'ropa-para-bebes')
  return PRODUCTS.filter((p) => p.categoria === categoryId || p.subcategoria === categoryId)
}

export function getRelated(product, limit = 4) {
  return PRODUCTS.filter((p) => p.slug !== product.slug && p.categoria === product.categoria).slice(0, limit)
}

export function searchProducts(query) {
  const q = normalize(query)
  if (!q) return []
  return PRODUCTS.filter((p) => {
    const hay = [p.nombre, p.descripcion, p.categoria, p.subcategoria, ...(p.etiquetas || [])]
      .filter(Boolean)
      .map(normalize)
      .join(' ')
    return hay.includes(q)
  })
}

// ---------- filtros + orden ----------
export const SORT_OPTIONS = [
  { value: 'novedades', label: 'Novedades' },
  { value: 'relevancia', label: 'Relevancia' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
  { value: 'nombre', label: 'Nombre A-Z' },
]

export function filterSortProducts(
  products,
  { category = null, subcategory = null, query = '', minPrice = null, maxPrice = null, inStock = false, sort = 'relevancia' } = {},
) {
  let list = [...products]

  if (category) list = list.filter((p) => p.categoria === category)
  if (subcategory) list = list.filter((p) => p.subcategoria === subcategory)

  if (query) {
    const q = normalize(query)
    list = list.filter((p) =>
      [p.nombre, p.descripcion, ...(p.etiquetas || [])].filter(Boolean).map(normalize).join(' ').includes(q),
    )
  }

  if (minPrice != null) list = list.filter((p) => (p.precio ?? Infinity) >= minPrice)
  if (maxPrice != null) list = list.filter((p) => (p.precio ?? -Infinity) <= maxPrice)
  if (inStock) list = list.filter((p) => p.stock == null || p.stock > 0)

  const priced = (a, b, dir) => {
    const pa = a.precio ?? (dir === 'asc' ? Infinity : -Infinity)
    const pb = b.precio ?? (dir === 'asc' ? Infinity : -Infinity)
    return dir === 'asc' ? pa - pb : pb - pa
  }

  switch (sort) {
    case 'precio-asc':
      list.sort((a, b) => priced(a, b, 'asc'))
      break
    case 'precio-desc':
      list.sort((a, b) => priced(a, b, 'desc'))
      break
    case 'nombre':
      list.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
      break
    case 'novedades':
    case 'relevancia':
    default:
      break
  }
  return list
}
