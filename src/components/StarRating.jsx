import { Star } from 'lucide-react'

// Muestra estrellas; si `onChange`, es seleccionable.
export default function StarRating({ value = 0, count = 0, onChange, size = 16, showCount = true, label }) {
  const rounded = Math.round((Number(value) || 0) * 2) / 2
  const a11yLabel = label || `Valoración ${rounded} de 5`
  return (
    <div className="inline-flex items-center gap-1" role={onChange ? 'radiogroup' : 'img'} aria-label={a11yLabel}>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = rounded >= n
          const half = !filled && rounded >= n - 0.5
          const color = filled || half ? 'text-salupi-brown fill-current' : 'text-salupi-brown/25'
          if (onChange) {
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={Math.round(value) === n}
                aria-label={`${n} estrella${n > 1 ? 's' : ''}`}
                className={`inline-flex min-h-6 min-w-6 items-center justify-center transition-transform hover:scale-110 ${Math.round(value) >= n ? 'text-salupi-brown fill-current' : 'text-salupi-brown/25'}`}
                onClick={() => onChange(n)}
              >
                <Star size={size} />
              </button>
            )
          }
          return <Star key={n} size={size} className={`${color} ${filled ? 'fill-current' : ''}`} />
        })}
      </div>
      {showCount && !onChange && count > 0 && (
        <span className="text-xs text-salupi-brown/90">({count})</span>
      )}
    </div>
  )
}
