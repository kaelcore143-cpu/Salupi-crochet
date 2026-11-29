import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

// items: [{ label, to? }]
export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Migas de pan" className="mb-4 text-sm text-salupi-brown/90">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to="/" className="inline-flex items-center gap-1 hover:underline" aria-label="Inicio">
            <Home size={14} />
          </Link>
        </li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={14} />
            {it.to ? (
              <Link to={it.to} className="hover:underline">
                {it.label}
              </Link>
            ) : (
              <span className="text-salupi-brown">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
