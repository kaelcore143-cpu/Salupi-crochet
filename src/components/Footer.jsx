import { Link } from 'react-router-dom'
import { contactWhatsAppLink } from '../utils/whatsapp'
import BrandImg from './BrandImg'

export default function Footer() {
  return (
    <footer className="bg-pattern mt-16 border-t border-salupi-brown/10">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <BrandImg src="/salupi-logo-rosado.jpg" alt="Salupi tejiendo" className="h-16 w-auto object-contain" hiddenIfMissing />
            <div>
              <h2 className="font-serif text-xl text-salupi-brown">Salupi Crochet © 2026</h2>
              <p className="text-sm text-salupi-brown/90">Hecho a mano con amor</p>
              <p className="text-sm font-medium text-salupi-brown/90">Cuentos que cobran vida</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1 text-sm text-salupi-brown/90">
            <Link to="/catalogo" className="inline-flex min-h-6 items-center hover:underline">Catálogo</Link>
            <Link to="/ofertas" className="inline-flex min-h-6 items-center hover:underline">Ofertas</Link>
            <Link to="/nosotros" className="inline-flex min-h-6 items-center hover:underline">Nuestra historia</Link>
            <Link to="/contacto" className="inline-flex min-h-6 items-center hover:underline">Contacto</Link>
          </nav>

          <div className="flex items-center gap-3">
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-primary text-sm">
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/salupicrochet/"
              target="_blank"
              rel="noopener"
              className="btn-outline text-sm"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
