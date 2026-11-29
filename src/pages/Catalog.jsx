import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { SlidersHorizontal, ShoppingBag } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import useAsync from '../hooks/useAsync'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'
import BrandImg from '../components/BrandImg'
import NotFound from './NotFound'
import { SkeletonGrid } from '../components/Skeleton'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { getCategory, filterSortProducts, loadProducts, SORT_OPTIONS } from '../data/index'

export default function Catalog() {
  const { categoryId } = useParams()
  const category = categoryId ? getCategory(categoryId) : null

  const { data, loading, error, reload } = useAsync(() => loadProducts(categoryId), [categoryId])
  const base = data || []

  const [sort, setSort] = useState('relevancia')
  const [filters, setFilters] = useState({ minPrice: null, maxPrice: null, inStock: false })
  const [showFilters, setShowFilters] = useState(false)

  const maxPriceHint = useMemo(() => {
    const priced = base.map((p) => p.precio).filter((n) => n != null)
    return priced.length ? Math.max(...priced) : null
  }, [base])

  const visible = useMemo(() => filterSortProducts(base, { ...filters, sort }), [base, filters, sort])

  const title = category ? category.nombre : 'Catálogo'
  useSeo({
    title,
    description: category?.descripcion || 'Todos nuestros tejidos hechos a mano en Salupi Crochet.',
  })

  if (categoryId && !category) return <NotFound />

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={category ? [{ label: 'Catálogo', to: '/catalogo' }, { label: category.nombre }] : [{ label: 'Catálogo' }]} />

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          {category?.mascota && <BrandImg src={category.mascota} alt="" className="h-14 w-auto object-contain" hiddenIfMissing />}
          <div>
            <h1 className="section-title">{title}</h1>
            <p className="text-sm text-salupi-brown/90">{category?.descripcion || 'Tejidos hechos a mano.'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowFilters((v) => !v)} className="btn-outline text-sm md:hidden" aria-expanded={showFilters}>
            <SlidersHorizontal size={16} /> Filtros
          </button>
          <label className="flex items-center gap-2 text-sm text-salupi-brown">
            Ordenar:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Ordenar productos"
              className="field min-h-0 rounded-xl px-2 py-1.5 text-sm"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[15rem_1fr]">
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block`}>
          <Filters filters={filters} onChange={setFilters} maxPriceHint={maxPriceHint} />
        </aside>

        <div aria-live="polite" aria-busy={loading}>
          {/* estado de carga: skeleton */}
          {loading && <SkeletonGrid count={6} />}

          {/* estado de error */}
          {!loading && error && (
            <ErrorState title="No se pudo cargar el catálogo" message="Ocurrió un problema. Reintenta." onRetry={reload} />
          )}

          {/* contenido */}
          {!loading && !error && (
            <>
              <p className="mb-4 text-sm text-salupi-brown/90">
                {visible.length} producto{visible.length !== 1 ? 's' : ''}
              </p>
              {visible.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              ) : (
                /* estado "no hay datos" */
                <EmptyState
                  icon={<ShoppingBag size={22} />}
                  title="Sin resultados"
                  message="No hay productos con esos filtros. Prueba a quitar alguno."
                  className="border border-dashed"
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
