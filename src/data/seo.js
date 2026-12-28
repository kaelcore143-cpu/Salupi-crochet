import { CATEGORIES, getAllProducts, getProduct, productImage } from './index'

const FIJAS = [
  { ruta: '/', title: 'Salupi Crochet: amigurumis, flores y regalos tejidos a mano', description: 'Amigurumis, flores eternas, muñecos de grado, regalos para bebé e insumos de crochet. Hecho a mano en Colombia. Pide por WhatsApp.' },
  { ruta: '/catalogo', title: 'Productos tejidos a crochet hechos a mano', description: 'Amigurumis, flores eternas, regalos personalizados, bebés, graduados y hogar. Tejidos a mano por Salupi Crochet.' },
  { ruta: '/nosotros', title: 'Sobre nosotros', description: 'Salupi Crochet nació del amor por los detalles y la magia de crear algo único con nuestras manos.' },
  { ruta: '/contacto', title: 'Contacto y pedidos por WhatsApp', description: 'Escríbenos por WhatsApp o Instagram para pedir o cotizar tu tejido a crochet.' },
  { ruta: '/terminos', title: 'Términos y Condiciones', description: 'Términos y condiciones de Salupi Crochet.' },
  { ruta: '/privacidad', title: 'Política de Privacidad', description: 'Política de privacidad de Salupi Crochet.' },
  { ruta: '/ofertas', title: 'Ofertas', description: 'Ofertas de Salupi Crochet.', noindex: true },
  { ruta: '/buscar', title: 'Buscar', description: 'Busca en Salupi Crochet.', noindex: true },
  { ruta: '/carrito', title: 'Tu carrito', description: 'Tu carrito de Salupi Crochet.', noindex: true },
]
const NO_ENCONTRADA = { ruta: '/404', title: 'Página no encontrada', description: 'Esta página no existe.', noindex: true }

const deProducto = (p) => ({ ruta: `/producto/${p.slug}`, title: p.nombre, description: p.descripcion, imagen: productImage(p), producto: p })

// Todas las páginas que se generan como HTML al compilar
export const paginas = () => [
  ...FIJAS,
  ...CATEGORIES.map((c) => ({ ruta: `/categoria/${c.id}`, title: c.title, description: `${c.descripcion} Pide por WhatsApp en Salupi Crochet.`, nombre: c.nombre })),
  ...getAllProducts().map(deProducto),
  NO_ENCONTRADA,
]

export function seoDe(pathname) {
  const ruta = pathname.replace(/\/+$/, '') || '/'
  const slug = ruta.match(/^\/producto\/(.+)$/)?.[1]
  const producto = slug && getProduct(slug)
  return producto ? deProducto(producto) : paginas().find((p) => p.ruta === ruta) || NO_ENCONTRADA
}

export const tituloCompleto = (p) => (p.title.includes('Salupi') ? p.title : `${p.title} | Salupi Crochet`)
