import { Heart } from 'lucide-react'
import AddToCartButton from './AddToCartButton'
import Pieza from './Pieza'
import ProductImage from './ProductImage'
import { Link } from 'react-router-dom'
import { productImage } from '../data/index'
import { priceLabel } from '../utils/format'

function Tarjeta({ product }) {
  return (
    <article className="card flex h-full flex-col p-2.5 text-center">
      <Link to={`/producto/${product.slug}`} className="block">
        <span className="block aspect-square overflow-hidden rounded-xl">
          <ProductImage src={productImage(product)} alt={product.nombre} className="h-full w-full object-cover" />
        </span>
        <h3 className="mt-3 text-[0.95rem] font-semibold leading-tight">{product.nombre}</h3>
      </Link>
      <p className="mb-3 mt-auto pt-1 font-bold">{priceLabel(product)}</p>
      <AddToCartButton product={product} label="Agregar" className="btn w-full bg-salupi-accent px-2" />
    </article>
  )
}

// Espacio sin producto: mantiene la vitrina armada sin inventar nada.
function Espacio() {
  return (
    <div className="card flex h-full flex-col p-2.5 text-center">
      <span className="puntada flex aspect-square items-center justify-center rounded-xl bg-salupi-accent/25">
        <Pieza id="ovillo" className="w-2/5 opacity-40" />
      </span>
      <p className="py-4 font-semibold">Muy pronto</p>
    </div>
  )
}

export default function Destacados({ titulo, products, action }) {
  const espacios = Math.max(0, 3 - products.length)
  return (
    <section>
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-salupi-accentDark/50" />
        <Heart size={18} className="text-salupi-accentDark" aria-hidden="true" />
        <h2 className="font-script text-[2rem] leading-none sm:text-4xl">{titulo}</h2>
        <Heart size={18} className="text-salupi-accentDark" aria-hidden="true" />
        <span className="h-px flex-1 bg-salupi-accentDark/50" />
      </div>
      <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {products.map((p) => <li key={p.slug}><Tarjeta product={p} /></li>)}
        {Array.from({ length: espacios }, (_, i) => <li key={i}><Espacio /></li>)}
      </ul>
      <div className="mt-5 text-center">{action}</div>
    </section>
  )
}
