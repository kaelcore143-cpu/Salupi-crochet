import { SITE_URL } from '../data/negocio'

export const WA_NUMBER = '573052782134'

function encode(s) {
  return encodeURIComponent(s)
}

// Construye el mensaje de pedido para WhatsApp (sin emojis problemáticos en URL)
export function buildOrderMessage(items, { totals, coupon } = {}) {
  const lines = ['Hola Salupi! Quiero hacer este pedido:', '']
  items.forEach((item) => {
    const precio = item.precio == null ? 'Consultar precio' : `$${formatNumber(item.precio)} COP`
    lines.push(`• ${item.nombre} x${item.cantidad} — ${precio}`)
    const p = item.personalizacion
    if (p) {
      const extras = []
      if (p.color) extras.push(`Color: ${p.color}`)
      if (p.dedicatoria) extras.push(`Dedicatoria: ${p.dedicatoria}`)
      if (p.notas) extras.push(`Notas: ${p.notas}`)
      if (extras.length) lines.push(`   ${extras.join(' | ')}`)
    }
  })
  lines.push('')
  if (totals) {
    if (totals.subtotal > 0) lines.push(`Subtotal: $${formatNumber(totals.subtotal)} COP`)
    if (totals.discount > 0) {
      lines.push(`Descuento${coupon ? ` (${coupon.code})` : ''}: -$${formatNumber(totals.discount)} COP`)
    }
    if (totals.subtotal > 0) lines.push(`Total estimado: $${formatNumber(totals.total)} COP`)
    if (totals.hasUnpriced) lines.push('(Hay productos con precio a consultar)')
  }
  lines.push('', 'Quedo atento/a. Gracias!')
  return lines.join('\n')
}

function formatNumber(n) {
  return new Intl.NumberFormat('es-CO').format(Math.round(n))
}

export function whatsappLink(text) {
  return `https://wa.me/${WA_NUMBER}?text=${encode(text)}`
}

// Pedido rápido de un solo producto desde la ficha
export function productWhatsAppLink(product, personalizacion) {
  const message = buildOrderMessage(
    [{ nombre: product.nombre, precio: product.precio, cantidad: 1, personalizacion }],
    { totals: null },
  )
  return whatsappLink(message)
}

// Trabajo de la galería: lleva el enlace de la foto para saber cuál le gustó
export function trabajoWhatsAppLink(t) {
  return whatsappLink(`Hola Salupi! Quiero uno así: ${t.titulo}.\n${SITE_URL}/fotos/${t.id}.jpg`)
}

// Contacto general
export function contactWhatsAppLink() {
  return `https://wa.me/${WA_NUMBER}`
}
