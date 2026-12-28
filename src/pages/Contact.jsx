import { Instagram } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import Pieza from '../components/Pieza'
import { REDES } from '../data/negocio'
import { contactWhatsAppLink } from '../utils/whatsapp'

export default function Contact() {
  return (
    <div className="caja grid items-center gap-10 py-10 md:grid-cols-[3fr_2fr]">
      <div>
        <Breadcrumbs items={[{ label: 'Contacto' }]} />
        <h1 className="font-script text-5xl leading-none sm:text-6xl">¿Hablamos?</h1>
        <p className="mt-4 max-w-md text-lg">¿Tienes una idea, quieres personalizar un pedido o consultar un precio? Escríbenos por WhatsApp.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-wa px-7 text-base">Escribir por WhatsApp</a>
          <a href={REDES.instagram} target="_blank" rel="noopener" className="btn-outline px-6 text-base"><Instagram size={18} aria-hidden="true" /> Instagram</a>
        </div>
      </div>
      <Pieza id="perrito" prioridad className="mx-auto h-80 w-auto" />
    </div>
  )
}
