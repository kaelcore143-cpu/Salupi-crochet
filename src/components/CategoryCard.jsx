import { Link } from 'react-router-dom'
import { Heart, Baby, Flower2, GraduationCap, Gift, Package } from 'lucide-react'

const ICONS = {
  amigurumis: Heart,
  bebes: Baby,
  'ropa-para-bebes': Baby,
  flores: Flower2,
  grados: GraduationCap,
  natalicios: Baby,
  insumos: Package,
  otros: Package,
}

export default function CategoryCard({ category }) {
  const Icon = ICONS[category.id] || Gift

  return (
    <Link
      to={`/categoria/${category.id}`}
      className="card group flex flex-col items-center gap-3 p-5 text-center hover:bg-salupi-accent/20"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-salupi-accent/20 text-salupi-brown">
        <Icon size={36} strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-lg text-salupi-brown group-hover:underline">{category.nombre}</h3>
      <span className="text-xs uppercase tracking-wide text-salupi-brown/90">Ver</span>
    </Link>
  )
}
