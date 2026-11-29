import { Link } from 'react-router-dom'
import useSeo from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Página no encontrada', description: 'La página que buscas no existe.' })

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-serif text-7xl font-bold text-salupi-brown">404</p>
      <h1 className="section-title mt-4">Esta página no existe</h1>
      <p className="mt-2 text-salupi-brown/90">Puede que el enlace esté roto o la página se haya movido.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-primary">Ir al inicio</Link>
        <Link to="/catalogo" className="btn-outline">Ver catálogo</Link>
      </div>
    </div>
  )
}
