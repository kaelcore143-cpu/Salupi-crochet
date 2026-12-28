import { Link } from 'react-router-dom'
import { Facebook, Heart, Instagram, MessageCircle, Youtube } from 'lucide-react'
import Pieza from './Pieza'
import { REDES } from '../data/negocio'
import { contactWhatsAppLink } from '../utils/whatsapp'

const TikTok = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M16.5 2h-3.3v13.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.3a6 6 0 1 0 5.2 6V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7Z" /></svg>
)

const ICONOS = [
  ['Instagram', REDES.instagram, <Instagram size={26} aria-hidden="true" />],
  ['Facebook', REDES.facebook, <Facebook size={26} aria-hidden="true" />],
  ['TikTok', REDES.tiktok, <TikTok />],
  ['YouTube', REDES.youtube, <Youtube size={26} aria-hidden="true" />],
  ['WhatsApp', contactWhatsAppLink(), <MessageCircle size={26} aria-hidden="true" />],
].filter(([, url]) => url)

export default function Footer() {
  return (
    <footer className="relative mt-16 text-white">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-8 w-full text-[#863d50] sm:h-14" aria-hidden="true">
        <path fill="currentColor" d="M0 34C160 2 300 4 470 24s330 34 480 14 190-26 250-22v45H0Z" />
      </svg>
      <Pieza id="rosas" className="pointer-events-none absolute -top-14 right-3 w-24 -rotate-12 sm:-top-20 sm:right-4 sm:w-36" />
      <div className="bg-[#863d50]">
        <div className="caja flex flex-col items-center gap-7 pb-9 pt-6 md:flex-row md:justify-between">
          <div className="text-center">
            <p className="font-script text-5xl leading-none">Salupi Crochet</p>
            <p className="mt-1 font-script text-2xl">Detalles tejidos que perduran</p>
            <p className="mt-2">Medellín, Colombia</p>
          </div>
          <ul className="flex gap-2">
            {ICONOS.map(([n, url, icono]) => (
              <li key={n}><a href={url} target="_blank" rel="noopener" aria-label={n} className="block rounded-full p-2.5 hover:bg-white/15">{icono}</a></li>
            ))}
          </ul>
          <nav aria-label="Información" className="flex flex-wrap justify-center gap-x-6">
            <Link to="/terminos" className="py-2 hover:underline">Términos y Condiciones</Link>
            <Link to="/privacidad" className="py-2 hover:underline">Política de Privacidad</Link>
          </nav>
        </div>
      </div>
      <p className="flex items-center justify-center gap-2 bg-[#9b4f63] px-20 py-4 text-center font-script text-2xl">
        Gracias por ser parte de nuestra historia <Heart size={18} className="shrink-0" aria-hidden="true" />
      </p>
    </footer>
  )
}
