import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findCoupon, getProduct } from '../data/index'

const CART_KEY = 'salupi_carrito' // misma clave que el sitio original

const CartContext = createContext(null)

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    // descarta lo que ya no existe en el catálogo
    return Array.isArray(raw) ? raw.filter((i) => getProduct(i.slug)) : []
  } catch {
    return []
  }
}

// item: { key, slug, nombre, imagen, precio, cantidad, personalizacion }
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [listo, setListo] = useState(false)
  const [coupon, setCoupon] = useState(null) // cupón aplicado

  // se lee tras montar para coincidir con el HTML generado
  useEffect(() => {
    setItems(readCart())
    setListo(true)
  }, [])

  useEffect(() => {
    if (!listo) return
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items))
    } catch {
      /* noop */
    }
  }, [items, listo])

  const addItem = useCallback((item, qty = 1) => {
    const key =
      item.key ||
      [item.slug || item.nombre, JSON.stringify(item.personalizacion || {})].join('::')
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.key === key)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], cantidad: next[idx].cantidad + qty }
        return next
      }
      return [...prev, { ...item, key, cantidad: qty }]
    })
  }, [])

  const removeItem = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), [])

  const setQty = useCallback(
    (key, qty) =>
      setItems((prev) => {
        const next = prev.map((i) => (i.key === key ? { ...i, cantidad: Math.max(1, qty) } : i))
        return next.filter((i) => i.cantidad > 0)
      }),
    [],
  )

  const changeQty = useCallback(
    (key, delta) =>
      setItems((prev) =>
        prev
          .map((i) => (i.key === key ? { ...i, cantidad: i.cantidad + delta } : i))
          .filter((i) => i.cantidad > 0),
      ),
    [],
  )

  const clear = useCallback(() => {
    setItems([])
    setCoupon(null)
  }, [])

  const applyCoupon = useCallback((code) => {
    const c = findCoupon(code)
    if (!c) return { ok: false, error: 'Cupón no válido' }
    setCoupon(c)
    return { ok: true, coupon: c }
  }, [])

  const removeCoupon = useCallback(() => setCoupon(null), [])

  const totals = useMemo(() => {
    const count = items.reduce((s, i) => s + i.cantidad, 0)
    const subtotal = items.reduce((s, i) => s + (i.precio || 0) * i.cantidad, 0)
    let discount = 0
    if (coupon) {
      const applies = !coupon.appliesTo || coupon.appliesTo.length === 0
      const base = applies
        ? subtotal
        : items.filter((i) => coupon.appliesTo.includes(i.slug)).reduce((s, i) => s + (i.precio || 0) * i.cantidad, 0)
      discount = coupon.type === 'percent' ? Math.round((base * coupon.value) / 100) : Math.min(coupon.value, base)
    }
    const total = Math.max(0, subtotal - discount)
    // hay productos sin precio fijo ("Consultar precio")
    const hasUnpriced = items.some((i) => i.precio == null)
    return { count, subtotal, discount, total, hasUnpriced }
  }, [items, coupon])

  const value = {
    items,
    coupon,
    addItem,
    removeItem,
    setQty,
    changeQty,
    clear,
    applyCoupon,
    removeCoupon,
    ...totals,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
