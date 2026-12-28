import { CATEGORIES, getAllProducts, getProduct, productImage } from './index'

const FIJAS = [
  { ruta: '/', title: 'Salupi Crochet: amigurumis y regalos tejidos en Medellín', description: 'Amigurumis, flores eternas, muñecos de grado, regalos para bebé e insumos de crochet. Hecho a mano en Medellín, envíos a todo el país.' },
  { ruta: '/catalogo', title: 'Productos tejidos a crochet hechos a mano', description: 'Amigurumis, flores eternas, regalos personalizados, bebés, graduados y hogar. Tejidos a mano por Salupi Crochet.' },
  { ruta: '/trabajos', title: 'Trabajos en crochet hechos a mano en Medellín', description: 'Fotos de amigurumis, flores, muñecos de grado y regalos tejidos por Salupi Crochet. Escoge uno y pide uno parecido por WhatsApp.', imagen: '/fotos/conejita-tulipanes.jpg' },
  { ruta: '/nosotros', title: 'Sobre nosotros', description: 'Salupi Crochet nació del amor por los detalles y la magia de crear algo único con nuestras manos.' },
  { ruta: '/contacto', title: 'Contacto y pedidos por WhatsApp', description: 'Pide o cotiza tu tejido a crochet por WhatsApp. Estamos en Medellín: pedidos en 3 a 5 días y envíos a todo el país.' },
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
  ...CATEGORIES.map((c) => ({ ruta: `/categoria/${c.id}`, title: c.title, description: `${c.descripcion} Hecho en Medellín, pide por WhatsApp.`, nombre: c.nombre })),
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
