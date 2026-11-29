import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { searchProducts, productImage } from '../data/index'
import ProductImage from './ProductImage'

export default function SearchBar({ className = '', onDone }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const ref = useRef(null)

  const suggestions = q.trim().length >= 2 ? searchProducts(q).slice(0, 6) : []
  const listId = useId()

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  function go(to) {
    navigate(to)
    setQ('')
    setOpen(false)
    onDone?.()
  }

  function onSubmit(e) {
    e.preventDefault()
    if (q.trim()) go(`/buscar?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <form onSubmit={onSubmit} role="search">
        <div className="flex items-center rounded-full border border-salupi-brown/20 bg-salupi-card px-3 py-2 focus-within:border-salupi-brown/50">
          <Search size={18} className="text-salupi-brown/90" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
            role="combobox"
            aria-expanded={open && suggestions.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            className="ml-2 w-full bg-transparent text-sm text-salupi-brown placeholder:text-salupi-brown/80 focus:outline-none"
          />
        </div>
      </form>

      {open && suggestions.length > 0 && (
        <ul id={listId} role="listbox" aria-label="Sugerencias de productos" className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-auto rounded-2xl border border-salupi-brown/10 bg-salupi-card p-2 shadow-lg">
          {suggestions.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() => go(`/producto/${p.slug}`)}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm text-salupi-brown hover:bg-salupi-accent/30"
              >
                <ProductImage src={productImage(p)} alt="" className="h-10 w-10 rounded-lg object-cover" loading="lazy" />
                <span className="flex-1 truncate">{p.nombre}</span>
              </button>
            </li>
          ))}
          <li className="border-t border-salupi-brown/10 pt-2">
            <button
              type="button"
              onClick={() => go(`/buscar?q=${encodeURIComponent(q.trim())}`)}
              className="w-full rounded-xl px-2 py-2 text-left text-sm font-medium text-salupi-brown hover:bg-salupi-accent/30"
            >
              Ver todos los resultados
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
