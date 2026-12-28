// Categorías del catálogo. Una categoría nueva = añadir un objeto aquí.
export const CATEGORIES = [
  {
    id: 'amigurumis',
    nombre: 'Amigurumis',
    descripcion: 'Muñecos tejidos a mano, únicos y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'bebes',
    nombre: 'Bebés',
    descripcion: 'Prendas y accesorios para bebé, únicos y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'ropa-para-bebes',
    nombre: 'Ropa para bebés',
    descripcion: 'Ropa tejida a mano, única y personalizable.',
    padre: 'bebes', // subcategoría dentro de "Bebés"
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'flores',
    nombre: 'Flores',
    descripcion: 'Flores tejidas a mano, únicas y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'grados',
    nombre: 'Grados',
    descripcion: 'Detalles tejidos para celebraciones de grado, únicos y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'natalicios',
    nombre: 'Natalicios',
    descripcion: 'Natalicios tejidos a mano, únicos y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'insumos',
    nombre: 'Insumos',
    descripcion: 'Todo lo que necesitas para crear tus propios proyectos.',
    mascota: '/salupi-logo-rosado.jpg',
  },
  {
    id: 'otros',
    nombre: 'Otros',
    descripcion: 'Varios tejidos hechos a mano, únicos y personalizables.',
    mascota: '/salupi-logo-rosado.jpg',
  },
]

// Categorías de nivel superior (para la navegación principal)
export const TOP_LEVEL_CATEGORIES = CATEGORIES.filter((c) => !c.padre)

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || null
}
