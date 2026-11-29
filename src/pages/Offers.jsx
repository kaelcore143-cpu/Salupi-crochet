import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Tag, BadgePercent } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import EmptyState from '../components/EmptyState'
import { getOnSale, COUPONS } from '../data/index'
import BrandImg from '../components/BrandImg'

export default function Offers() {
  const products = useMemo(() => getOnSale(), [])
  useSeo({ title: 'Ofertas', description: 'Ofertas y descuentos en tejidos hechos a mano por Salupi Crochet.' })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Ofertas' }]} />

      {/* banner 20% */}
      <section className="mb-8 overflow-hidden rounded-2xl border border-salupi-accentDark/30 bg-salupi-accent/30 p-6 md:p-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-salupi-brown/90">Ofertas</p>
            <h1 className="section-title">20% de descuento</h1>
            <p className="mt-1 text-salupi-brown/90">En productos seleccionados</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-salupi-card px-4 py-2 text-sm text-salupi-brown">
              <Tag size={15} /> Usa el cupón <strong>SALUPI20</strong> en el carrito
            </p>
          </div>
          <BrandImg src="/salupi-logo.jpeg" alt="Salupi emocionada" className="h-24 w-auto object-contain" hiddenIfMissing />
        </div>
      </section>

      {/* cupones */}
      {COUPONS.length > 0 && (
        <section className="mb-8">
          <h2 className="section-title mb-4">Cupones disponibles</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUPONS.map((c) => (
              <div key={c.code} className="card flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold text-salupi-brown">{c.code}</p>
                  <p className="text-sm text-salupi-brown/90">{c.description}</p>
                </div>
                <span className="chip border-salupi-accentDark bg-salupi-accent/40 text-salupi-brown">{c.type === 'percent' ? `${c.value}%` : 'descuento'}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* productos */}
      <section>
        <h2 className="section-title mb-5">Productos en oferta</h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<BadgePercent size={24} />}
            title="Sin productos en oferta por ahora"
            message="Aun así puedes usar el cupón SALUPI20 en cualquier pedido."
            action={<Link to="/catalogo" className="btn-primary">Explorar catálogo</Link>}
          />
        )}
      </section>
    </div>
  )
}
