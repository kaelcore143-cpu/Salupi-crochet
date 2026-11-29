// Formato de moneda COP (sin decimales)
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export function formatCOP(amount) {
  if (amount == null || Number.isNaN(amount)) return null
  return copFormatter.format(amount)
}

export function priceLabel(product) {
  return product?.precio == null ? 'Consultar precio' : formatCOP(product.precio)
}
