import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import Pieza from './Pieza'
import { contactWhatsAppLink } from '../utils/whatsapp'

const ESCENAS = [
  { nombre: 'Amigurumis y graduados', piezas: [['graduada', 'h-[84%]'], ['coneja', 'h-[97%] z-10'], ['graduado', 'h-[80%]']] },
  { nombre: 'Flores eternas', piezas: [['orquidea', 'h-[74%]'], ['rosas-fucsia', 'h-[58%] z-10'], ['margaritas', 'h-[60%]']] },
  { nombre: 'Regalos y bebés', piezas: [['conejita', 'h-[74%]'], ['perrito', 'h-[60%] z-10'], ['zapaticos', 'h-[28%] z-20']] },
]

export default function Hero() {
  const [i, setI] = useState(0)
  const mover = (d) => setI((v) => (v + d + ESCENAS.length) % ESCENAS.length)

  return (
    <section className="hero relative overflow-hidden">
      <Pieza id="rosas" className="pointer-events-none absolute -left-28 bottom-14 hidden w-52 rotate-[18deg] xl:block" />
      <div className="caja relative grid items-center gap-4 pb-28 pt-8 md:grid-cols-[5fr_7fr] md:pb-32 md:pt-6">
        <div className="relative z-10 text-center">
          <h1 className="font-script text-[3.6rem] leading-[0.95] sm:text-7xl lg:text-[5.4rem]">
            Salupi Crochet
          </h1>
          <svg viewBox="0 0 300 26" className="mx-auto mt-1 w-56 text-salupi-accentDark" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 16c48-14 92-10 128 0 5-14 16-12 18-5 2-7 14-9 17 4 40-9 84-12 129 0" />
          </svg>
          <p className="mt-3 font-script text-[1.9rem] leading-tight [text-wrap:balance] sm:text-4xl">Creación, color y ternura en un solo lugar</p>
          <p className="mx-auto mt-4 max-w-sm">Amigurumis, flores, regalos y ahora… ¡todos los insumos que necesitas para crear!</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/catalogo" className="btn-primary px-7 text-base">
              <ShoppingCart size={19} aria-hidden="true" /> Comprar Ahora <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-outline px-6 text-base">Pedir por WhatsApp</a>
          </div>
        </div>

        <div role="group" aria-roledescription="carrusel" aria-label="Lo que tejemos">
          <div className="relative h-[16rem] sm:h-[25rem] md:h-[21rem] lg:h-[29rem] xl:h-[31rem]">
            <span className="mesa" aria-hidden="true" />
            {ESCENAS.map((e, n) => (
              <div
                key={e.nombre}
                aria-hidden={n !== i}
                className={`absolute inset-x-0 bottom-3 top-0 flex items-end justify-center transition-opacity duration-500 ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              >
                {e.piezas.map(([id, cls], k) => (
                  <Pieza key={id} id={id} prioridad={n === 0} alt={k === 0 ? `${e.nombre} tejidos a crochet` : ''} className={`relative -mx-1.5 w-auto max-w-none sm:-mx-3 ${cls}`} />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-4">
            <button type="button" onClick={() => mover(-1)} className="flecha" aria-label="Anterior"><ChevronLeft size={22} /></button>
            <p className="min-w-[13rem] text-center font-semibold" aria-live="polite">{ESCENAS[i].nombre}</p>
            <button type="button" onClick={() => mover(1)} className="flecha" aria-label="Siguiente"><ChevronRight size={22} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
