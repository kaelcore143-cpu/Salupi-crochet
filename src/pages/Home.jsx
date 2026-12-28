import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Gem, Gift, Heart, Mail, Truck } from 'lucide-react'
import CategoryArches from '../components/CategoryArches'
import Destacados from '../components/Destacados'
import Hero from '../components/Hero'
import Pieza from '../components/Pieza'
import Preguntas from '../components/Preguntas'
import Trabajos from '../components/Trabajos'
import { TRABAJOS } from '../data/trabajos'
import { PRODUCT_CATEGORIES, getFeatured } from '../data/index'
import { contactWhatsAppLink, whatsappLink } from '../utils/whatsapp'

const PERKS = [
  [Gem, 'Alta Calidad', 'en nuestros productos'],
  [Truck, 'Envíos Rápidos', 'a todo el país'],
  [Heart, 'Atención', 'personalizada'],
  [Gift, 'Empaque', 'especial'],
]

function Novedades() {
  const [email, setEmail] = useState('')
  function onSubmit(e) {
    e.preventDefault()
    window.open(whatsappLink(`Hola Salupi! Quiero recibir sus novedades. Mi correo es ${email}`), '_blank', 'noopener')
  }
  return (
    <form onSubmit={onSubmit} className="card p-6">
      <p className="mb-3 text-center font-bold">Suscríbete y recibe nuestras novedades</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="field flex flex-1 items-center gap-2 rounded-full">
          <Mail size={19} className="shrink-0" aria-hidden="true" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" autoComplete="email" className="w-full min-w-0 bg-transparent focus:outline-none" />
        </label>
        <button type="submit" className="btn-primary">Suscribirme</button>
      </div>
      <p className="mt-2 text-center text-sm">Tu solicitud se envía por WhatsApp.</p>
    </form>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <div className="caja relative z-10 -mt-20 space-y-14 pb-6 md:space-y-16">
        <nav aria-label="Categorías">
          <CategoryArches categories={PRODUCT_CATEGORIES} />
        </nav>

        <section className="grid gap-x-5 gap-y-14 lg:grid-cols-2">
          <div className="panel bg-salupi-accent/60">
            <div className="flex w-[42%] shrink-0 items-end justify-center self-stretch">
              <Pieza id="rosas-fucsia" className="-mt-12 w-full max-w-[15rem] object-contain" />
            </div>
            <div className="flex-1 py-7 text-center">
              <h2 className="font-script text-[1.9rem] leading-none sm:text-[2.3rem]">Nuestros Productos Artesanales</h2>
              <p className="mx-auto my-4 max-w-[17rem]">Diseños únicos, tejidos con amor para cada ocasión.</p>
              <Link to="/catalogo" className="btn-primary">Ver Colección <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="panel bg-salupi-sage">
            <div className="flex-1 py-7 text-center">
              <h2 className="font-script text-[1.9rem] leading-none sm:text-[2.3rem]">Insumos de Crochet</h2>
              <p className="mx-auto my-4 max-w-[17rem]">Todo lo que necesitas para crear tus propios proyectos.</p>
              <Link to="/categoria/insumos" className="btn bg-salupi-olive text-white">Ver Insumos <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="flex w-[50%] shrink-0 items-end justify-center self-stretch">
              <Pieza id="insumos" className="-mt-10 mb-5 w-full object-contain" />
            </div>
          </div>
        </section>

        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
          <Destacados
            titulo="Productos Destacados"
            products={getFeatured(3)}
            action={<Link to="/catalogo" className="btn-outline">Ver todos los productos</Link>}
          />
          <Destacados
            titulo="Insumos Destacados"
            products={getFeatured(3, 'insumos')}
            action={<Link to="/categoria/insumos" className="btn-outline">Ver todos los insumos</Link>}
          />
        </div>

        <section>
          <div className="mb-6 text-center">
            <h2 className="section-title">Trabajos que ya tejimos</h2>
            <p className="mt-3">¿Te gusta alguno? Tócalo y pregúntanos por uno parecido.</p>
          </div>
          <Trabajos trabajos={TRABAJOS.slice(0, 4)} />
          <div className="mt-7 text-center"><Link to="/trabajos" className="btn-outline">Ver todos los trabajos</Link></div>
        </section>

        <ul className="grid grid-cols-2 gap-y-6 rounded-3xl bg-salupi-accent/50 px-4 py-6 lg:grid-cols-4 lg:divide-x lg:divide-salupi-accentDark/40">
          {PERKS.map(([Icon, a, b]) => (
            <li key={a} className="flex flex-col items-center justify-center gap-2 px-2 text-center sm:flex-row sm:gap-4 sm:text-left">
              <Icon size={40} strokeWidth={1.4} className="shrink-0 text-salupi-berry" aria-hidden="true" />
              <span className="leading-tight"><strong className="block">{a}</strong>{b}</span>
            </li>
          ))}
        </ul>

        <section className="grid items-start gap-6 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div className="text-center lg:pt-4 lg:text-left">
            <h2 className="section-title">Preguntas frecuentes</h2>
            <p className="mt-2">¿Te quedó otra duda? Te respondemos por WhatsApp.</p>
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-wa mt-5">Hacer una pregunta</a>
          </div>
          <Preguntas />
        </section>

        <section className="grid items-center gap-6 lg:grid-cols-[1fr_1.35fr_1fr]">
          <p className="text-center font-script text-[2.6rem] leading-[1.05]">
            Tejemos sueños,<br />creamos sonrisas
          </p>
          <Novedades />
          <div className="rounded-3xl bg-salupi-sage p-6 text-center">
            <p className="mb-3 text-lg font-bold">Pedidos por WhatsApp</p>
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn-wa">Escríbenos aquí <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
    </>
  )
}
