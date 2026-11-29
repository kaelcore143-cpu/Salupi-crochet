import { formatCOP } from '../utils/format'

// Filtros controlados. filters = { minPrice, maxPrice, inStock }
export default function Filters({ filters, onChange, maxPriceHint }) {
  function set(k, v) {
    onChange({ ...filters, [k]: v })
  }

  return (
    <div className="space-y-5 rounded-2xl border border-salupi-brown/10 bg-salupi-card p-4">
      <div>
        <h2 className="mb-2 text-sm font-semibold text-salupi-brown">Rango de precio (COP)</h2>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Mín"
            value={filters.minPrice ?? ''}
            onChange={(e) => set('minPrice', e.target.value === '' ? null : Number(e.target.value))}
            className="field px-2 py-1.5"
            aria-label="Precio mínimo"
          />
          <span className="text-salupi-brown/90">–</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Máx"
            value={filters.maxPrice ?? ''}
            onChange={(e) => set('maxPrice', e.target.value === '' ? null : Number(e.target.value))}
            className="field px-2 py-1.5"
            aria-label="Precio máximo"
          />
        </div>
        {maxPriceHint != null && (
          <p className="mt-1 text-xs text-salupi-brown/90">Máx. disponible: {formatCOP(maxPriceHint) || '—'}</p>
        )}
        <p className="mt-1 text-[11px] text-salupi-brown/90">Los productos «Consultar precio» no se filtran por precio.</p>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-salupi-brown">
        <input
          type="checkbox"
          checked={!!filters.inStock}
          onChange={(e) => set('inStock', e.target.checked)}
          className="h-4 w-4 accent-[#DCA49F]"
        />
        Solo disponibles
      </label>

      <button
        type="button"
        onClick={() => onChange({ minPrice: null, maxPrice: null, inStock: false })}
        className="inline-flex min-h-6 items-center text-xs text-salupi-brown/90 underline hover:underline"
      >
        Limpiar filtros
      </button>
    </div>
  )
}
