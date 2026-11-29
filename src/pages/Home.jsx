import { Link } from 'react-router-dom'
import useSeo from '../hooks/useSeo'
import ProductCard from '../components/ProductCard'
import CategoryCard from '../components/CategoryCard'
import EmptyState from '../components/EmptyState'
import BrandImg from '../components/BrandImg'
import { TOP_LEVEL_CATEGORIES, getFeatured, getOnSale } from '../data/index'
import { contactWhatsAppLink } from '../utils/whatsapp'

export default function Home() {
  useSeo({})
  const featured = getFeatured(4)
  const onSale = getOnSale(4)

  return (
    <div>
      {/* ---------------- HERO ---------------- */}
      <section className="bg-pattern relative overflow-hidden border-b border-salupi-brown/10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-slide-up text-center md:text-left">
            <h1 className="font-serif text-5xl font-bold text-salupi-brown md:text-6xl">SALUPI CROCHET</h1>
            <p className="mt-3 font-serif text-2xl italic text-salupi-brown">Cuentos que cobran vida</p>
            <p className="mt-1 text-salupi-brown/90">Cada creación tiene historia</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Link to="/catalogo" className="btn-primary">Explorar catálogo</Link>
              <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-outline">Pedir por WhatsApp</a>
            </div>
          </div>
          <div className="relative flex justify-center">
            <BrandImg src="/salupi-logo-rosado.jpg" alt="Arreglo floral tejido en crochet" className="max-h-80 w-full max-w-md rounded-2xl object-cover shadow-md" hiddenIfMissing />
            {/* decoraciones máx 1-2 por sección */}
            <span className="pointer-events-none absolute -left-4 top-0 hidden md:block">
              <BrandImg src="/flor.svg" alt="" className="h-16 w-16 object-contain opacity-80" hiddenIfMissing />
            </span>
            {/* flor flotante del lado derecho */}
            <span className="pointer-events-none absolute -right-4 bottom-4 z-10 hidden md:block">
              <BrandImg src="/flor.svg" alt="" className="h-16 w-16 animate-float object-contain" hiddenIfMissing />
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- BIENVENIDA ---------------- */}
      <section className="bg-salupi-accent/20">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-5">
          <span className="font-serif text-lg tracking-wide text-salupi-brown">SALUPI TE DA LA BIENVENIDA</span>
          <BrandImg src="/salupi-logo-rosado.jpg" alt="Salupi" className="h-12 w-auto object-contain" hiddenIfMissing />
        </div>
      </section>

      {/* ---------------- CATEGORÍAS ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="section-title mb-3 text-center">¿Qué te gustaría descubrir hoy?</h2>
        <p className="mb-8 text-center text-salupi-brown/90">Explora nuestras categorías</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TOP_LEVEL_CATEGORIES.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      {/* ---------------- MÁS VENDIDOS ---------------- */}
      <section className="bg-salupi-card/60 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center justify-center gap-3">
            <BrandImg src="/salupi-logo-rosado.jpg" alt="Salupi" className="h-16 w-auto object-contain" hiddenIfMissing />
            <h2 className="section-title">LOS MÁS VENDIDOS</h2>
          </div>
          {featured.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <EmptyState title="Aún no hay destacados" message="Estamos preparando la vitrina. Muy pronto verás lo más pedido aquí." />
          )}
        </div>
      </section>

      {/* ---------------- OFERTAS ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="overflow-hidden rounded-2xl border border-salupi-accentDark/30 bg-salupi-accent/30 p-6 md:p-8">
          <div className="mb-6 flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h2 className="section-title">20% de descuento</h2>
              <p className="text-salupi-brown/90">En productos seleccionados · usa el cupón SALUPI20</p>
            </div>
            <BrandImg src="/salupi-icon.svg" alt="Salupi" className="h-16 w-auto object-contain" hiddenIfMissing />
          </div>
          {onSale.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {onSale.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- PERSONALIZAR ---------------- */}
      <section id="personalizar" className="bg-salupi-card/60 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="section-title mb-2">Personaliza tu pedido</h2>
          <p className="mb-5 text-salupi-brown/90">
            Elige una base del catálogo y añade tus toques especiales. En cada producto puedes indicar color, dedicatoria y notas.
          </p>
          <div className="flex justify-center">
            <BrandImg src="/salupi-icon.svg" alt="Salupi" className="mb-5 h-24 w-auto object-contain" hiddenIfMissing />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/catalogo" className="btn-primary">Elegir producto</Link>
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-outline">Hablar por WhatsApp</a>
          </div>
        </div>
      </section>

      {/* ---------------- CONTACTO ---------------- */}
      <section id="contacto" className="mx-auto max-w-7xl px-4 py-14">
        <div className="card p-8 text-center">
          <h2 className="section-title mb-4">¿Hablamos?</h2>
          <BrandImg src="/salupi-logo.jpeg" alt="Salupi" className="mx-auto mb-4 h-16 w-auto object-contain" hiddenIfMissing />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-primary">WhatsApp</a>
            <a href="https://www.instagram.com/salupicrochet/" target="_blank" rel="noopener" className="btn-outline">Instagram</a>
          </div>
        </div>
      </section>
    </div>
  )
}
