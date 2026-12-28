// Categorías de la tienda. Una categoría nueva = añadir un objeto aquí.
// `pieza` es un recorte de public/piezas.
export const CATEGORIES = [
  {
    id: 'amigurumis',
    nombre: 'Amigurumis',
    pieza: 'coneja',
    title: 'Amigurumis personalizados tejidos a mano en Colombia',
    descripcion: 'Conejas, ositos, perritos y muñecas tejidos a crochet, con los colores y detalles que elijas.',
  },
  {
    id: 'flores',
    nombre: 'Flores Eternas',
    pieza: 'orquidea',
    title: 'Flores eternas tejidas a crochet: ramos y macetas',
    descripcion: 'Rosas, girasoles, orquídeas y margaritas a crochet, en ramo o maceta. No se marchitan.',
  },
  {
    id: 'regalos',
    nombre: 'Regalos Personalizados',
    pieza: 'caja-corazon',
    title: 'Regalos personalizados tejidos a crochet',
    descripcion: 'Regalos tejidos a mano para aniversarios, cumpleaños y fechas especiales, con tu dedicatoria.',
  },
  {
    id: 'bebes',
    nombre: 'Bebés',
    pieza: 'zapaticos',
    title: 'Regalos para bebé tejidos a crochet',
    descripcion: 'Gorros, zapaticos, vestidos y muñecos tejidos para recién nacidos y baby shower.',
  },
  {
    id: 'grados',
    nombre: 'Graduados',
    pieza: 'graduado',
    title: 'Muñecos de grado tejidos a crochet personalizados',
    descripcion: 'Muñecos con toga, birrete y diploma, tejidos parecidos a la persona que se gradúa.',
  },
  {
    id: 'hogar',
    nombre: 'Hogar',
    pieza: 'lampara',
    title: 'Decoración para el hogar tejida a crochet',
    descripcion: 'Lámparas, centros de mesa y detalles tejidos para darle calidez a tu casa.',
  },
  {
    id: 'detalles',
    nombre: 'Detalles Especiales',
    pieza: 'corazon',
    title: 'Detalles especiales a crochet para sorprender',
    descripcion: 'Detalles tejidos para decir gracias, te quiero o felicitaciones.',
  },
  {
    id: 'insumos',
    nombre: 'Insumos',
    pieza: 'insumos',
    title: 'Insumos de crochet: lanas, ganchillos y accesorios',
    descripcion: 'Todo lo que necesitas para crear tus propios proyectos de crochet.',
  },
]

// Productos tejidos y materiales van en secciones separadas del menú
export const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'insumos')

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || null
}
