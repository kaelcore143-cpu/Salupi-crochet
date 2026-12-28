import { Plus } from 'lucide-react'
import { PREGUNTAS } from '../data/preguntas'

export default function Preguntas() {
  return (
    <div className="card divide-y divide-salupi-accent px-5 sm:px-7">
      {PREGUNTAS.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <Plus size={22} className="shrink-0 text-salupi-berry transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-prose pb-5">{a}</p>
        </details>
      ))}
    </div>
  )
}
