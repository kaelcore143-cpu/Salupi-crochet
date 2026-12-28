// Estado "no hay datos". Mensaje claro + acción sugerida.
export default function EmptyState({ icon, title = 'No hay nada aquí', message, action, className = '' }) {
  return (
    <div className={`card flex flex-col items-center gap-3 p-10 text-center ${className}`}>
      {icon && (
        <span className="flex min-h-12 min-w-12 items-center justify-center text-salupi-berry" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="font-script text-4xl leading-tight">{title}</h2>
      {message && <p className="max-w-md text-salupi-brown">{message}</p>}
      {action}
    </div>
  )
}
