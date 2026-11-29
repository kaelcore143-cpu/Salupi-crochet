import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductImage from '../components/ProductImage'
import CouponInput from '../components/CouponInput'
import EmptyState from '../components/EmptyState'
import { useCart } from '../context/CartContext'
import { formatCOP } from '../utils/format'
import { whatsappLink, buildOrderMessage } from '../utils/whatsapp'

export default function CartPage() {
  useSeo({ title: 'Carrito', description: 'Tu carrito de compras.' })
  const { items, count, subtotal, discount, total, hasUnpriced, coupon, changeQty, removeItem, clear } = useCart()

  const orderLink = items.length
    ? whatsappLink(buildOrderMessage(items, { totals: { subtotal, discount, total, hasUnpriced }, coupon }))
    : '#'

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Carrito' }]} />
      <h1 className="section-title mb-6">🧶 Tu carrito</h1>

      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={24} />}
          title="Tu carrito está vacío"
          message="Añade tejidos que te encanten y coordina el pedido por WhatsApp."
          action={<Link to="/catalogo" className="btn-primary">Explorar catálogo</Link>}
        />
      ) : (
        <div className="grid gap-8 md:grid-cols-[1fr_20rem]">
          {/* items */}
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.key} className="card flex gap-4 p-4">
                <ProductImage src={item.imagen} alt={item.nombre} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                <div className="flex-1">
                  <h2 className="font-serif text-lg leading-tight text-salupi-brown">{item.nombre}</h2>
                  {item.personalizacion && <PersonalizationNote p={item.personalizacion} />}
                  <p className="mt-1 text-sm text-salupi-brown/90">
                    {item.precio == null ? 'Consultar precio' : `${formatCOP(item.precio)} c/u`}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-salupi-brown/20">
                      <button type="button" onClick={() => changeQty(item.key, -1)} className="inline-flex min-h-6 min-w-6 items-center justify-center px-2 py-1 text-salupi-brown" aria-label="Restar">−</button>
                      <span className="min-w-[1.5rem] text-center text-sm">{item.cantidad}</span>
                      <button type="button" onClick={() => changeQty(item.key, 1)} className="inline-flex min-h-6 min-w-6 items-center justify-center px-2 py-1 text-salupi-brown" aria-label="Sumar">+</button>
                    </div>
                    <button type="button" onClick={() => removeItem(item.key)} className="inline-flex min-h-6 items-center gap-1 text-sm text-salupi-brown/90 hover:underline">
                      <Trash2 size={15} /> Quitar
                    </button>
                  </div>
                </div>
                <div className="text-sm font-medium text-salupi-brown">
                  {item.precio == null ? '' : formatCOP(item.precio * item.cantidad)}
                </div>
              </li>
            ))}
          </ul>

          {/* resumen */}
          <aside className="card h-fit space-y-4 p-5">
            <h2 className="font-serif text-xl text-salupi-brown">Resumen</h2>
            <CouponInput />
            <div className="space-y-1 border-t border-salupi-brown/10 pt-3 text-sm">
              <Row label="Productos" value={count} />
              <Row label="Subtotal" value={formatCOP(subtotal) || '$0'} />
              {discount > 0 && <Row label={`Descuento${coupon ? ` (${coupon.code})` : ''}`} value={`-${formatCOP(discount)}`} />}
              <Row label="Total estimado" value={formatCOP(total) || '$0'} bold />
            </div>
            {hasUnpriced && <p className="text-xs text-salupi-brown/90">Hay productos con precio a consultar.</p>}
            <a href={orderLink} target="_blank" rel="noopener" className="btn-primary w-full">
              Enviar pedido por WhatsApp
            </a>
            <button type="button" onClick={clear} className="flex min-h-6 w-full items-center justify-center text-xs text-salupi-brown/90 hover:underline">
              Vaciar carrito
            </button>
          </aside>
        </div>
      )}
    </div>
  )
}

function Row({ label, value, bold }) {
  return (
    <div className={`flex justify-between ${bold ? 'text-base font-semibold text-salupi-brown' : 'text-salupi-brown/90'}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

function PersonalizationNote({ p }) {
  const parts = []
  if (p.color) parts.push(`Color: ${p.color}`)
  if (p.dedicatoria) parts.push(`Dedicatoria: ${p.dedicatoria}`)
  if (p.notas) parts.push(`Notas: ${p.notas}`)
  if (!parts.length) return null
  return <p className="mt-1 text-xs text-salupi-brown/90">{parts.join(' · ')}</p>
}
