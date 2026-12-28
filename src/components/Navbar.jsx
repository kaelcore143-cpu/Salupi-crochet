import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, Menu, X, ChevronDown, Truck, Heart, ShieldCheck } from 'lucide-react'
import { TOP_LEVEL_CATEGORIES } from '../data/index'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'
import CartDrawer from './CartDrawer'
import BrandImg from './BrandImg'

const PRODUCT_LINKS = [
  { to: '/catalogo', label: 'Todo el catálogo' },
  ...TOP_LEVEL_CATEGORIES.filter((c) => c.id !== 'insumos').map((c) => ({ to: `/categoria/${c.id}`, label: c.nombre })),
  { to: '/ofertas', label: 'Ofertas' },
]

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Productos', children: PRODUCT_LINKS },
  { to: '/categoria/insumos', label: 'Insumos' },
  { to: '/nosotros', label: 'Sobre Nosotros' },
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
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 bg-salupi-berry px-4 py-1.5 text-xs text-white">
        <span className="flex items-center gap-1.5"><Truck size={14} aria-hidden="true" /> Envíos a todo el país</span>
        <span className="flex items-center gap-1.5"><Heart size={14} aria-hidden="true" /> Hecho a mano con amor</span>
        <span className="flex items-center gap-1.5"><ShieldCheck size={14} aria-hidden="true" /> Compra segura</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-salupi-brown/10 bg-salupi-bg/95 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4 py-2">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
              <BrandImg src="/salupi-logo.jpeg" alt="" className="h-12 w-12 rounded-full object-cover" hiddenIfMissing />
              <span className="font-script text-2xl font-bold leading-none">Salupi Crochet</span>
            </Link>

            <ul className="mx-auto hidden items-center gap-1 lg:flex">
              {NAV.map((n) => (
                <li key={n.label} className="group relative">
                  <NavLink to={n.to} end={n.end} className={({ isActive }) => `${linkCls({ isActive })} inline-flex items-center gap-1 whitespace-nowrap`}>
                    {n.label}
                    {n.children && <ChevronDown size={14} aria-hidden="true" />}
                  </NavLink>
                  {n.children && (
                    <ul className="invisible absolute left-0 top-full z-50 w-52 rounded-2xl bg-salupi-card p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {n.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.to} className="block rounded-xl px-3 py-1.5 text-sm hover:bg-salupi-accent/40">{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <SearchBar className="ml-auto hidden w-52 md:block lg:ml-0" />

            <div className="ml-auto flex items-center gap-1 md:ml-0">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative rounded-full p-2 text-salupi-brown hover:bg-salupi-accent/30"
                aria-label={count > 0 ? `Ver carrito, ${count} producto${count !== 1 ? 's' : ''}` : 'Ver carrito'}
              >
                <ShoppingCart size={22} aria-hidden="true" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-salupi-berry px-1 text-[11px] font-bold text-white">
                    {count}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="rounded-full p-2 text-salupi-brown hover:bg-salupi-accent/30 lg:hidden"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          <SearchBar className="mt-2 md:hidden" onDone={() => setMenuOpen(false)} />
        </nav>

        {/* menú móvil */}
        {menuOpen && (
          <div className="border-t border-salupi-brown/10 bg-salupi-card px-4 py-4 lg:hidden">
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
