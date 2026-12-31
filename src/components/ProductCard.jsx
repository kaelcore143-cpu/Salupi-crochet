import { MOSTRAR_RESENAS } from '../data/negocio'
import { Link } from 'react-router-dom'
import { productImage, discountPct, isOnSale } from '../data/index'
import { priceLabel } from '../utils/format'
import ProductImage from './ProductImage'
import StarRating from './StarRating'
import { useReviews } from '../context/ReviewsContext'

export default function ProductCard({ product }) {
  const { getAverage } = useReviews()
  const { average, count } = getAverage(product.slug)
  const sale = isOnSale(product)

  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link to={`/producto/${product.slug}`} className="relative block aspect-square overflow-hidden bg-salupi-bg">
        {product.oferta && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-salupi-accent px-3 py-1 text-xs font-semibold text-salupi-brown">
            Oferta
          </span>
        )}
        {sale && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-salupi-brown px-2.5 py-1 text-xs font-semibold text-white">
            -{discountPct(product)}%
          </span>
        )}
        <ProductImage
          src={productImage(product)}
          alt={product.nombre}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold text-lg leading-tight text-salupi-brown">
          <Link to={`/producto/${product.slug}`} className="hover:underline">
            {product.nombre}
          </Link>
        </h3>

        {product.descripcion && <p className="line-clamp-2 text-sm text-salupi-brown">{product.descripcion}</p>}

        {MOSTRAR_RESENAS && (
          <div className="mt-1">
            <StarRating value={average} count={count} size={14} />
          </div>
        )}

        <div className="mt-auto pt-1">
          <div className="flex items-baseline gap-2">
            <span className={`font-semibold ${product.precio == null ? 'text-sm italic' : 'text-lg'}`}>
              {priceLabel(product)}
            </span>
            {sale && <span className="text-sm text-salupi-brown line-through">{priceLabel({ precio: product.precioAntes })}</span>}
          </div>
        </div>

        <Link to={`/producto/${product.slug}`} className="btn-outline mt-1 w-full text-sm">
          Ver producto
        </Link>
      </div>
    </article>
  )
}
