import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import AddToCartButton from '../components/AddToCartButton'
import ReviewsSection from '../components/ReviewsSection'
import StarRating from '../components/StarRating'
import NotFound from './NotFound'
import { useReviews } from '../context/ReviewsContext'
import { productWhatsAppLink } from '../utils/whatsapp'
import { priceLabel } from '../utils/format'
import {
  getProduct,
  getRelated,
  getCategory,
  productImage,
  isOnSale,
  discountPct,
} from '../data/index'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)

  const [imgIndex, setImgIndex] = useState(0)
  const [qty, setQty] = useState(1)
  const [personalizacion, setPersonalizacion] = useState({ color: '', dedicatoria: '', notas: '' })
  const { getAverage } = useReviews()

  // useSeo es un hook: va ANTES de cualquier return anticipado
  useSeo({
    title: product?.nombre,
    description: product?.descripcion,
    image: product ? productImage(product) : undefined,
  })

  if (!product) return <NotFound />

  const images = product.imagenes?.length ? product.imagenes : [productImage(product)]
  const safeIndex = Math.min(imgIndex, images.length - 1)
  const category = getCategory(product.categoria)
  const { average, count } = getAverage(product.slug)
  const related = getRelated(product, 4)
  const sale = isOnSale(product)

  const setP = (k, v) => setPersonalizacion((prev) => ({ ...prev, [k]: v }))
  const personalizationPayload = product.personalizable
    ? {
        color: personalizacion.color.trim() || undefined,
        dedicatoria: personalizacion.dedicatoria.trim() || undefined,
        notas: personalizacion.notas.trim() || undefined,
      }
    : null
  const cleanPayload =
    personalizationPayload && Object.values(personalizationPayload).some(Boolean) ? personalizationPayload : null

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Catálogo', to: '/catalogo' },
          ...(category ? [{ label: category.nombre, to: `/categoria/${category.id}` }] : []),
          { label: product.nombre },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-2">
        {/* galería */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-salupi-card">
            <ProductImage src={images[safeIndex]} alt={product.nombre} className="h-full w-full object-cover" loading="eager" />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-salupi-card/90 p-1.5 shadow hover:bg-salupi-card"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-salupi-card/90 p-1.5 shadow hover:bg-salupi-card"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  aria-label={`Ver imagen ${i + 1} de ${images.length}`}
                  aria-current={i === safeIndex ? 'true' : undefined}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${i === safeIndex ? 'border-salupi-accentDark' : 'border-transparent'}`}
                >
                  <ProductImage src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* info */}
        <div>
          {product.oferta && <span className="chip mb-2 border-salupi-accentDark bg-salupi-accent/40 text-salupi-brown">Oferta</span>}
          <h1 className="section-title">{product.nombre}</h1>

          <div className="mt-2 flex items-center gap-3">
            <StarRating value={average} count={count} size={18} />
            {category && (
              <Link to={`/categoria/${category.id}`} className="chip hover:border-salupi-brown/40">
                {category.nombre}
              </Link>
            )}
          </div>

          {product.descripcion && <p className="mt-4 text-salupi-brown/90">{product.descripcion}</p>}

          {/* precio */}
          <div className="mt-5 flex items-baseline gap-3">
            <span className={`font-serif ${product.precio == null ? 'text-xl' : 'text-3xl'}`}>
              {priceLabel(product)}
            </span>
            {sale && <span className="text-salupi-brown/90 line-through">{priceLabel({ precio: product.precioAntes })}</span>}
            {sale && <span className="rounded-full bg-salupi-brown px-2 py-0.5 text-xs font-semibold text-white">-{discountPct(product)}%</span>}
          </div>

          {/* stock */}
          <p className="mt-1 text-sm text-salupi-brown/90">
            {product.stock == null ? 'Hecho a pedido' : product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
          </p>

          {/* personalización */}
          {product.personalizable && (
            <fieldset className="card mt-5 space-y-3 p-4">
              <legend className="px-1 font-serif text-base text-salupi-brown">Personaliza tu pedido</legend>
              <div>
                <label htmlFor="pd-color" className="mb-1 block text-sm text-salupi-brown/90">Color principal</label>
                <input
                  id="pd-color"
                  type="text"
                  value={personalizacion.color}
                  onChange={(e) => setP('color', e.target.value)}
                  placeholder="Ej: rosa, azul cielo…"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pd-dedicatoria" className="mb-1 block text-sm text-salupi-brown/90">Dedicatoria</label>
                <input
                  id="pd-dedicatoria"
                  type="text"
                  value={personalizacion.dedicatoria}
                  onChange={(e) => setP('dedicatoria', e.target.value)}
                  placeholder="Ej: Para mi bebé con amor"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pd-notas" className="mb-1 block text-sm text-salupi-brown/90">Notas adicionales</label>
                <textarea
                  id="pd-notas"
                  value={personalizacion.notas}
                  onChange={(e) => setP('notas', e.target.value)}
                  rows={2}
                  placeholder="Talla, material, referencia de imagen…"
                  className="field resize-y"
                />
              </div>
            </fieldset>
          )}

          {/* cantidad + acciones */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-salupi-brown/20 bg-salupi-card">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 text-salupi-brown" aria-label="Restar">−</button>
              <span className="min-w-[2rem] text-center">{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} className="px-3 py-2 text-salupi-brown" aria-label="Sumar">+</button>
            </div>
            <AddToCartButton product={product} personalizacion={cleanPayload} qty={qty} className="btn-primary flex-1" />
            <a
              href={productWhatsAppLink(product, cleanPayload)}
              target="_blank"
              rel="noopener"
              className="btn-outline"
            >
              <MessageCircle size={18} /> Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* reseñas */}
      <ReviewsSection slug={product.slug} />

      {/* relacionados */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="section-title mb-5">Productos relacionados</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
