import { Link } from 'react-router-dom'
import Pieza from '../components/Pieza'

export default function NotFound() {
  return (
    <div className="caja py-16 text-center">
      <Pieza id="ovillo" className="mx-auto w-28" />
      <h1 className="section-title mt-5">Esta página no existe</h1>
      <p className="mt-2">Puede que el enlace sea antiguo o la página se haya movido.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Ir al inicio</Link>
        <Link to="/catalogo" className="btn-outline">Ver productos</Link>
      </div>
    </div>
  )
}
