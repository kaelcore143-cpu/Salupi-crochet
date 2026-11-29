import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { TOP_LEVEL_CATEGORIES } from '../data/index'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'
import CartDrawer from './CartDrawer'
import BrandImg from './BrandImg'

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/ofertas', label: 'Ofertas' },
  { to: '/nosotros', label: 'Nuestra historia' },
  { to: '/contacto', label: 'Contacto' },
]

const linkCls = ({ isActive }) =>
  `rounded-full px-3 py-1.5 text-sm transition-colors ${
    isActive ? 'bg-salupi-accent/50 text-salupi-brown' : 'text-salupi-brown/90 hover:bg-salupi-accent/30 hover:text-salupi-brown'
  }`

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { count } = useCart()

  // Escape cierra menú móvil y carrito
  useEffect(() => {
    if (!menuOpen && !cartOpen) return
    function onKey(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setCartOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen, cartOpen])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-salupi-brown/10 bg-salupi-bg/90 backdrop-blur">
        <nav className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center gap-4">
            {/* logo SVG */}
            <Link to="/" className="flex shrink-0 items-center" onClick={() => setMenuOpen(false)}>
              <BrandImg src="/salupi-logo.jpeg" alt="Salupi Crochet" className="h-11 w-auto object-contain" hiddenIfMissing />
            </Link>

            {/* buscador */}
            <SearchBar className="hidden max-w-md flex-1 md:block" />

            {/* acciones */}
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative rounded-full p-2 text-salupi-brown hover:bg-salupi-accent/30"
                aria-label={count > 0 ? `Ver carrito, ${count} producto${count !== 1 ? 's' : ''}` : 'Ver carrito'}
              >
                <ShoppingCart size={22} aria-hidden="true" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-salupi-brown px-1 text-[11px] font-bold text-white">
                    {count}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="rounded-full p-2 text-salupi-brown hover:bg-salupi-accent/30 md:hidden"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* buscador móvil */}
          <SearchBar className="mt-3 md:hidden" onDone={() => setMenuOpen(false)} />

          {/* navegación */}
          <div className="mt-3 hidden flex-wrap items-center gap-1 md:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={linkCls}>
                {n.label}
              </NavLink>
            ))}
          </div>

          {/* categorías */}
          <div className="mt-2 hidden flex-wrap items-center gap-1 md:flex">
            {TOP_LEVEL_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/categoria/${c.id}`}
                className="rounded-full border border-salupi-brown/15 bg-salupi-card px-3 py-1 text-xs text-salupi-brown/90 hover:border-salupi-brown/40 hover:underline"
              >
                {c.nombre}
              </Link>
            ))}
          </div>
        </nav>

        {/* menú móvil */}
        {menuOpen && (
          <div className="border-t border-salupi-brown/10 bg-salupi-card px-4 py-4 md:hidden">
            <ul className="flex flex-col gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.end} className={linkCls} onClick={() => setMenuOpen(false)}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1">
              {TOP_LEVEL_CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  to={`/categoria/${c.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-salupi-brown/15 px-3 py-1 text-xs text-salupi-brown/90"
                >
                  {c.nombre}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
