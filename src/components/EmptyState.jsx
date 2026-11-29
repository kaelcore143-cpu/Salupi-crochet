// Estado "no hay datos". Mensaje claro + acción sugerida.
export default function EmptyState({ icon, title = 'No hay nada aquí', message, action, className = '' }) {
  return (
    <div className={`card flex flex-col items-center gap-3 p-10 text-center ${className}`}>
      {icon && (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-salupi-accent/30 text-salupi-brown" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="font-serif text-lg text-salupi-brown">{title}</h2>
      {message && <p className="max-w-sm text-sm text-salupi-brown/90">{message}</p>}
      {action}
    </div>
  )
}
