import { Link } from 'react-router-dom'
import { Heart, Instagram, MessageCircle } from 'lucide-react'
import { contactWhatsAppLink } from '../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#8a3654] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-8 md:flex-row md:justify-between">
        <div className="text-center">
          <p className="font-script text-4xl font-bold">
            Salupi Crochet <Heart className="inline" size={22} aria-hidden="true" />
          </p>
          <p className="font-script text-lg">Detalles tejidos que perduran</p>
        </div>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/salupicrochet/" target="_blank" rel="noopener" aria-label="Instagram" className="p-2 hover:opacity-75">
            <Instagram aria-hidden="true" />
          </a>
          <a href={contactWhatsAppLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="p-2 hover:opacity-75">
            <MessageCircle aria-hidden="true" />
          </a>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="/terminos" className="hover:underline">Términos y Condiciones</Link>
          <Link to="/privacidad" className="hover:underline">Política de Privacidad</Link>
        </nav>
      </div>
      <p className="bg-black/15 py-4 text-center font-script text-lg">
        Gracias por ser parte de nuestra historia <Heart className="inline" size={16} aria-hidden="true" />
      </p>
    </footer>
  )
}
