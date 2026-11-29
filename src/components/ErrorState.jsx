import { AlertTriangle, RefreshCw } from 'lucide-react'

// Estado "algo falla". Acción clara de reintentar.
export default function ErrorState({ title = 'No se pudo cargar', message, onRetry, retryLabel = 'Reintentar' }) {
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 p-8 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-salupi-accent text-salupi-brown" aria-hidden="true">
        <AlertTriangle size={24} />
      </span>
      <h2 className="font-serif text-xl text-salupi-brown">{title}</h2>
      {message && <p className="max-w-sm text-sm text-salupi-brown/90">{message}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-outline mt-1 text-sm">
          <RefreshCw size={16} /> {retryLabel}
        </button>
      )}
    </div>
  )
}
