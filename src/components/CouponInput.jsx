import { useState } from 'react'
import { Tag } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CouponInput() {
  const { coupon, applyCoupon, removeCoupon } = useCart()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState(null)

  function onApply(e) {
    e.preventDefault()
    const res = applyCoupon(code)
    if (res.ok) {
      setMsg({ type: 'ok', text: `Cupón aplicado: ${res.coupon.code}` })
      setCode('')
    } else {
      setMsg({ type: 'err', text: res.error })
    }
  }

  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-salupi-sage bg-salupi-sage/30 px-3 py-2 text-sm">
        <span className="flex items-center gap-2 text-salupi-brown">
          <Tag size={15} /> {coupon.code} · {coupon.description}
        </span>
        <button type="button" onClick={removeCoupon} className="inline-flex min-h-6 items-center text-xs text-salupi-brown/90 underline hover:underline">
          Quitar
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onApply} className="space-y-1">
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Código de cupón"
          className="field"
          aria-label="Código de cupón"
        />
        <button type="submit" className="btn-outline shrink-0 text-sm">
          Aplicar
        </button>
      </div>
      {msg && (
        <p role={msg.type === 'err' ? 'alert' : 'status'} className={`text-xs ${msg.type === 'ok' ? 'text-salupi-brown/90' : 'font-semibold text-salupi-brown'}`}>
          {msg.text}
        </p>
      )}
    </form>
  )
}
