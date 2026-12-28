import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, Menu, X, ChevronDown, Truck, Heart, ShieldCheck } from 'lucide-react'
import { PRODUCT_CATEGORIES, getOnSale } from '../data/index'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'
import CartDrawer from './CartDrawer'

const PRODUCT_LINKS = [
  { to: '/catalogo', label: 'Todos los productos' },
  ...PRODUCT_CATEGORIES.map((c) => ({ to: `/categoria/${c.id}`, label: c.nombre })),
  ...(getOnSale().length ? [{ to: '/ofertas', label: 'Ofertas' }] : []),
]

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Productos', children: PRODUCT_LINKS },
  { to: '/categoria/insumos', label: 'Insumos' },
  { to: '/trabajos', label: 'Trabajos' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const linkCls = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
    isActive ? 'bg-salupi-accent text-salupi-brown' : 'text-salupi-brown/90 hover:bg-salupi-accent/30 hover:text-salupi-brown'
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
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 bg-salupi-berry px-4 py-2 text-sm text-white">
        <span className="flex items-center gap-1.5"><Truck size={14} aria-hidden="true" /> Envíos a todo el país</span>
        <span className="flex items-center gap-1.5"><Heart size={14} aria-hidden="true" /> Hecho a mano con amor</span>
        <span className="flex items-center gap-1.5"><ShieldCheck size={14} aria-hidden="true" /> Compra segura</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-salupi-brown/10 bg-salupi-bg/95 backdrop-blur">
        <nav className="mx-auto max-w-[76rem] px-4 py-2">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
              <img src="/logo-192.png" alt="" width="60" height="60" className="h-[3.75rem] w-[3.75rem] rounded-full" />
              <span className="font-script leading-none">
                <span className="block text-[1.75rem]">Salupi Crochet</span>
                <span className="mt-1 hidden text-lg sm:block lg:hidden xl:block">Detalles tejidos que perduran</span>
              </span>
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
              {PRODUCT_CATEGORIES.map((c) => (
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
