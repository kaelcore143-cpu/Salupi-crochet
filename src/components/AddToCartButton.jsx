import { useState } from 'react'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { productImage } from '../data/index'

export default function AddToCartButton({ product, personalizacion, qty = 1, className = '', label = 'Agregar al carrito' }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function onAdd() {
    addItem(
      {
        slug: product.slug,
        nombre: product.nombre + personalizationSuffix(personalizacion),
        imagen: productImage(product),
        precio: product.precio ?? null,
        personalizacion: personalizacion || null,
      },
      qty,
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button type="button" onClick={onAdd} className={className || 'btn-primary'}>
      {added ? <Check size={18} /> : <ShoppingCart size={18} />}
      {added ? '¡Agregado!' : label}
    </button>
  )
}

function personalizationSuffix(p) {
  if (!p) return ''
  const parts = []
  if (p.color) parts.push(`Color: ${p.color}`)
  if (p.dedicatoria) parts.push(`Dedicatoria: ${p.dedicatoria}`)
  if (p.notas) parts.push(`Notas: ${p.notas}`)
  return parts.length ? ` (${parts.join(' | ')})` : ''
}
