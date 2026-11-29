import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import EmptyState from '../components/EmptyState'
import { searchProducts, filterSortProducts, SORT_OPTIONS } from '../data/index'

export default function Search() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const [sort, setSort] = useState('relevancia')

  const results = useMemo(() => filterSortProducts(searchProducts(q), { sort }), [q, sort])

  useSeo({ title: q ? `Buscar: ${q}` : 'Buscar', description: `Resultados para "${q}".` })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Catálogo', to: '/catalogo' }, { label: `Buscar: ${q}` }]} />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="section-title">Resultados para «{q}»</h1>
          <p className="text-sm text-salupi-brown/90">
            {results.length} producto{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
          </p>
        </div>
        {results.length > 1 && (
          <label className="flex items-center gap-2 text-sm text-salupi-brown">
            Ordenar:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="field w-auto py-1.5"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchX size={24} />}
          title={`Sin resultados para «${q}»`}
          message="Prueba con otra palabra, revisa la ortografía o explora todo el catálogo."
          action={<Link to="/catalogo" className="btn-primary">Ver catálogo completo</Link>}
        />
      )}
    </div>
  )
}
