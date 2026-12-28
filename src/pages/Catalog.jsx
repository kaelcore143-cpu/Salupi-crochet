import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import CategoryArches from '../components/CategoryArches'
import EmptyState from '../components/EmptyState'
import Filters from '../components/Filters'
import Pieza from '../components/Pieza'
import ProductCard from '../components/ProductCard'
import NotFound from './NotFound'
import { CATEGORIES, SORT_OPTIONS, filterSortProducts, getAllProducts, getByCategory, getCategory } from '../data/index'
import { whatsappLink } from '../utils/whatsapp'

export default function Catalog() {
  const { categoryId } = useParams()
  const category = categoryId ? getCategory(categoryId) : null
  const base = useMemo(() => (categoryId ? getByCategory(categoryId) : getAllProducts()), [categoryId])
  const [sort, setSort] = useState('relevancia')
  const [filters, setFilters] = useState({ minPrice: null, maxPrice: null, inStock: false })
  const visible = useMemo(() => filterSortProducts(base, { ...filters, sort }), [base, filters, sort])

  if (categoryId && !category) return <NotFound />

  const nombre = category?.nombre || 'Productos'
  const precios = base.map((p) => p.precio).filter((n) => n != null)

  return (
    <>
      <section className="hero">
        <div className="caja flex items-end justify-between gap-4 pt-6">
          <div className="self-center pb-10 pt-4">
            <Breadcrumbs items={category ? [{ label: 'Productos', to: '/catalogo' }, { label: nombre }] : [{ label: nombre }]} />
            <h1 className="font-script text-5xl leading-none sm:text-6xl">{nombre}</h1>
            <p className="mt-3 max-w-md text-lg">{category?.descripcion || 'Diseños únicos, tejidos con amor para cada ocasión.'}</p>
          </div>
          <Pieza id={category?.pieza || 'canasta'} prioridad className="h-40 w-auto max-w-[42%] shrink-0 object-contain object-bottom sm:h-64" />
        </div>
      </section>

      <div className="caja space-y-14 py-10">
        {base.length === 0 ? (
          <EmptyState
            icon={<Pieza id="ovillo" className="w-16" />}
            title="Estamos preparando esta colección"
            message="Muy pronto verás los productos aquí. Mientras tanto, cuéntanos qué buscas y te ayudamos."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <a href={whatsappLink(`Hola Salupi! Me interesa: ${nombre}.`)} target="_blank" rel="noopener" className="btn-wa">Preguntar por WhatsApp</a>
                <Link to="/trabajos" className="btn-outline">Ver trabajos hechos</Link>
              </div>
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-[15rem_1fr]">
            <aside>
              <Filters filters={filters} onChange={setFilters} maxPriceHint={precios.length ? Math.max(...precios) : null} />
            </aside>
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p aria-live="polite">{visible.length} producto{visible.length !== 1 ? 's' : ''}</p>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar productos" className="field w-auto">
                  {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              {visible.length ? (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {visible.map((p) => <ProductCard key={p.slug} product={p} />)}
                </div>
              ) : (
                <EmptyState title="Sin resultados" message="No hay productos con esos filtros. Prueba a quitar alguno." />
              )}
            </div>
          </div>
        )}

        <nav aria-label="Otras categorías">
          <h2 className="section-title mb-6 text-center">{category ? 'Explora otras categorías' : 'Busca por categoría'}</h2>
          <CategoryArches categories={CATEGORIES.filter((c) => c !== category)} />
        </nav>
      </div>
    </>
  )
}
