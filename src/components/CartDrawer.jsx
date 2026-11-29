import { Link } from 'react-router-dom'
import { X, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatCOP } from '../utils/format'
import { whatsappLink, buildOrderMessage } from '../utils/whatsapp'
import CouponInput from './CouponInput'
import ProductImage from './ProductImage'

export default function CartDrawer({ open, onClose }) {
  const { items, count, subtotal, discount, total, hasUnpriced, coupon, changeQty, removeItem, clear } = useCart()

  const orderLink = items.length
    ? whatsappLink(buildOrderMessage(items, { totals: { subtotal, discount, total, hasUnpriced }, coupon }))
    : '#'

  return (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 z-50 bg-salupi-brown/30 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      {/* panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-salupi-card shadow-2xl transition-[transform,visibility] duration-300 ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Tu carrito"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-salupi-brown/10 px-5 py-4">
          <p className="font-serif text-xl text-salupi-brown">🧶 Tu carrito</p>
          <button type="button" onClick={onClose} className="rounded-full p-1.5 hover:bg-salupi-accent/30" aria-label="Cerrar carrito">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-salupi-brown/90">Tu carrito está vacío</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3">
                  <ProductImage src={item.imagen} alt={item.nombre} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="font-medium leading-tight text-salupi-brown">{item.nombre}</p>
                    {item.personalizacion && <PersonalizationNote p={item.personalizacion} />}
                    <p className="text-sm text-salupi-brown/90">
                      {item.precio == null ? 'Consultar precio' : formatCOP(item.precio)}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-salupi-brown/20">
                        <button type="button" onClick={() => changeQty(item.key, -1)} className="inline-flex min-h-6 min-w-6 items-center justify-center px-2 py-1 text-salupi-brown" aria-label="Restar">−</button>
                        <span className="min-w-[1.5rem] text-center text-sm">{item.cantidad}</span>
                        <button type="button" onClick={() => changeQty(item.key, 1)} className="inline-flex min-h-6 min-w-6 items-center justify-center px-2 py-1 text-salupi-brown" aria-label="Sumar">+</button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.key)} className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-lg text-salupi-brown/90 hover:underline" aria-label="Eliminar">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-salupi-brown">
                    {item.precio == null ? '' : formatCOP(item.precio * item.cantidad)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-salupi-brown/10 px-5 py-4">
            <CouponInput />
            <div className="space-y-1 text-sm">
              <Row label="Subtotal" value={formatCOP(subtotal) || '$0'} />
              {discount > 0 && <Row label={`Descuento${coupon ? ` (${coupon.code})` : ''}`} value={`-${formatCOP(discount)}`} />}
              <Row label="Total estimado" value={formatCOP(total) || '$0'} bold />
              {hasUnpriced && <p className="text-xs text-salupi-brown/90">Hay productos con precio a consultar.</p>}
            </div>

            <a
              href={orderLink}
              target="_blank"
              rel="noopener"
              className="btn-primary w-full"
              aria-disabled={items.length === 0}
            >
              Enviar pedido por WhatsApp
            </a>
            <div className="flex items-center justify-between text-xs">
              <Link to="/carrito" onClick={onClose} className="text-salupi-brown/90 underline hover:underline">
                Ver carrito completo
              </Link>
              <button type="button" onClick={clear} className="text-salupi-brown/90 hover:underline">
                Vaciar carrito
              </button>
            </div>
            <p className="text-center text-[11px] text-salupi-brown/90">({count} producto{count !== 1 ? 's' : ''})</p>
          </div>
        )}
      </aside>
    </>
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
  return <p className="mt-0.5 text-xs text-salupi-brown/90">{parts.join(' · ')}</p>
}
