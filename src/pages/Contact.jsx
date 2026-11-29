import { MessageCircle, Instagram } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import BrandImg from '../components/BrandImg'
import { contactWhatsAppLink } from '../utils/whatsapp'

export default function Contact() {
  useSeo({ title: 'Contacto', description: '¿Hablamos? Escríbenos por WhatsApp o Instagram.' })

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Contacto' }]} />

      <div className="card p-8 text-center">
        <h1 className="section-title mb-2">¿Hablamos?</h1>
        <p className="mb-6 text-salupi-brown/90">
          ¿Tienes una idea, quieres personalizar un pedido o consultar un precio? Escríbenos.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-primary">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a href="https://www.instagram.com/salupicrochet/" target="_blank" rel="noopener" className="btn-outline">
            <Instagram size={18} /> Instagram
          </a>
        </div>
        <div className="mt-6 flex justify-center">
          <BrandImg src="/salupi-logo-rosado.jpg" alt="Salupi" className="h-24 w-auto object-contain" hiddenIfMissing />
        </div>
      </div>
    </div>
  )
}
