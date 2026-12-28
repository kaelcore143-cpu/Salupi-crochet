import { useState } from 'react'
import Breadcrumbs from '../components/Breadcrumbs'
import Pieza from '../components/Pieza'
import Trabajos from '../components/Trabajos'
import { getCategory } from '../data/index'
import { TRABAJOS } from '../data/trabajos'
import { contactWhatsAppLink } from '../utils/whatsapp'

const CATEGORIAS = [...new Set(TRABAJOS.map((t) => t.categoria))]

export default function Works() {
  const [cat, setCat] = useState(null)
  const visibles = cat ? TRABAJOS.filter((t) => t.categoria === cat) : TRABAJOS

  return (
    <>
      <section className="hero">
        <div className="caja flex items-end justify-between gap-4 pt-6">
          <div className="self-center pb-10 pt-4">
            <Breadcrumbs items={[{ label: 'Trabajos' }]} />
            <h1 className="font-script text-5xl leading-none sm:text-6xl">Nuestros trabajos</h1>
            <p className="mt-3 max-w-md text-lg">Piezas que ya tejimos en Medellín. Toca la que te guste y pregúntanos por una parecida.</p>
          </div>
          <Pieza id="conejita" prioridad className="h-40 w-auto max-w-[42%] shrink-0 object-contain object-bottom sm:h-64" />
        </div>
      </section>
      <div className="caja py-10">
        <div role="group" aria-label="Filtrar trabajos" className="mb-8 flex flex-wrap gap-2">
          {[null, ...CATEGORIAS].map((c) => (
            <button key={c || 'todos'} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`btn ${cat === c ? 'bg-salupi-berry text-white' : 'bg-salupi-accent/50'}`}>
              {c ? getCategory(c).nombre : 'Todos'}
            </button>
          ))}
        </div>
        <Trabajos trabajos={visibles} />
        <div className="mt-12 rounded-3xl bg-salupi-sage p-8 text-center">
          <p className="font-script text-4xl leading-tight">¿Tienes otra idea?</p>
          <p className="mb-5 mt-2">Envíanos una foto o cuéntanos qué te imaginas.</p>
          <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-wa">Contar mi idea por WhatsApp</a>
        </div>
      </div>
    </>
  )
}
