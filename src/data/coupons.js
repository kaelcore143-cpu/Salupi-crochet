// Cupones de descuento. Un cupón nuevo = añadir un objeto aquí.
// type: 'percent' (value = % sobre el subtotal) | 'fixed' (value = COP a restar)
// El sitio actual anuncia «20% DE DESCUENTO en productos seleccionados».
export const COUPONS = [
  {
    code: 'SALUPI20',
    type: 'percent',
    value: 20,
    description: '20% de descuento',
    // si se define, solo aplica a esos slugs; si es null, aplica a todo el pedido
    appliesTo: null,
  },
]

export function findCoupon(code) {
  if (!code) return null
  const c = COUPONS.find((x) => x.code.toUpperCase() === String(code).trim().toUpperCase())
  return c || null
}
