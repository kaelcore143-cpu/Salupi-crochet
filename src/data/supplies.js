// Insumos de crochet. Precio null -> "Consultar precio" (no inventar valores).
// Las imágenes son ilustraciones: reemplazar por fotos reales cuando existan.
const supply = (slug, nombre, descripcion, imagen) => ({
  id: slug,
  slug,
  nombre,
  categoria: 'insumos',
  descripcion,
  precio: null,
  imagenes: [`/img/insumos/${imagen}.svg`],
})

export const SUPPLIES = [
  supply('lana-premium', 'Lana Premium', 'Ovillos de lana para tus proyectos de crochet.', 'lana'),
  supply('set-de-ganchillos', 'Set de ganchillos', 'Ganchillos de crochet en varios calibres.', 'ganchillos'),
  supply('marcadores', 'Marcadores', 'Marcadores de puntos para no perder la cuenta.', 'marcadores'),
]
