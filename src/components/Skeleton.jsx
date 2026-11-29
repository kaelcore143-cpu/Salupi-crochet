// Esqueletos de carga (skeleton loading) — en vez de espacios vacíos o spinners.
// Anuncian carga con aria-busy + role="status" para lectores de pantalla.

export function Skeleton({ className = '', ...props }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" {...props} />
}

export function SkeletonText({ lines = 2, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={`h-3 ${i === lines - 1 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  )
}

export function SkeletonCard({ className = '' }) {
  return (
    <article className={`card overflow-hidden ${className}`} aria-busy="true">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-9 w-full rounded-full" />
      </div>
    </article>
  )
}

export function SkeletonGrid({ count = 8, className = '' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Cargando contenido"
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}

export function SkeletonProductDetail() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" aria-label="Cargando producto" className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  )
}

// Fallback para React.Suspense (carga de rutas con code-splitting)
export function SkeletonPage() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" aria-label="Cargando página" className="mx-auto max-w-7xl px-4 py-8">
      <Skeleton className="mb-6 h-9 w-1/3" />
      <Skeleton className="mb-4 h-4 w-1/2" />
      <SkeletonGrid count={4} />
    </div>
  )
}
