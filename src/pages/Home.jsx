import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Gem, Gift, Heart, Mail, ShoppingCart, Truck } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import AddToCartButton from '../components/AddToCartButton'
import { getByCategory, getProduct, productImage } from '../data/index'
import { priceLabel } from '../utils/format'
import { contactWhatsAppLink, WA_NUMBER } from '../utils/whatsapp'

const img = (n) => `/img/home/${n}.jpg`

const HERO = [
  { src: img('hero-coneja'), alt: 'Coneja Rita tejida en crochet' },
  { src: img('hero-graduada'), alt: 'Muñeca graduada tejida en crochet' },
  { src: img('hero-graduado'), alt: 'Muñeco graduado tejido en crochet' },
]

const CATS = [
  ['Amigurumis', 'cat-amigurumis', '/categoria/amigurumis'],
  ['Flores Eternas', 'cat-flores', '/categoria/flores'],
  ['Regalos Personalizados', 'cat-regalos', '/producto/munecos-personalizados'],
  ['Bebés', 'cat-bebes', '/categoria/bebes'],
  ['Graduados', 'cat-grados', '/categoria/grados'],
  ['Hogar', 'cat-hogar', '/categoria/otros'],
  ['Detalles Especiales', 'cat-detalles', '/categoria/natalicios'],
]

const FEATURED = [
  ['coneja-rita', img('dest-coneja')],
  ['graduacion', img('dest-graduada')],
  ['detalles-florales', img('dest-flores')],
]

const PERKS = [
  [Gem, 'Alta Calidad en Nuestros Productos'],
  [Truck, 'Envíos Rápidos a Todo el País'],
  [Heart, 'Atención Personalizada'],
  [Gift, 'Empaque Especial'],
]

function Title({ children }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-salupi-berry">
      <span className="h-px flex-1 bg-salupi-accentDark" />
      <Heart size={16} aria-hidden="true" />
      <h2 className="font-script text-3xl font-bold">{children}</h2>
      <Heart size={16} aria-hidden="true" />
      <span className="h-px flex-1 bg-salupi-accentDark" />
    </div>
  )
}

function MiniCard({ product, image }) {
  return (
    <article className="card flex flex-col p-2 text-center">
      <Link to={`/producto/${product.slug}`} className="block">
        <img src={image} alt={product.nombre} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
        <h3 className="mt-2 font-sans text-sm font-semibold leading-tight">{product.nombre}</h3>
      </Link>
      <p className="mb-2 mt-auto pt-1 text-sm font-semibold">{priceLabel(product)}</p>
      <AddToCartButton product={product} label="Agregar" className="btn w-full bg-salupi-accent px-2 text-salupi-brown" />
    </article>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    const text = `Hola Salupi! Quiero recibir sus novedades. Mi correo es ${email}`
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <form onSubmit={onSubmit} className="card p-4">
      <p className="mb-3 text-center text-sm font-semibold">Suscríbete y recibe nuestras novedades</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="field flex items-center gap-2 rounded-full">
          <Mail size={18} aria-hidden="true" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo electrónico"
            aria-label="Tu correo electrónico"
            className="w-full min-w-0 bg-transparent focus:outline-none"
          />
        </label>
        <button type="submit" className="btn-primary">Suscribirme</button>
      </div>
      <p className="mt-2 text-center text-xs">Se envía por WhatsApp.</p>
    </form>
  )
}

export default function Home() {
  useSeo({})
  const featured = FEATURED.map(([slug, image]) => [getProduct(slug), image]).filter(([p]) => p)
  const supplies = getByCategory('insumos')

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-r from-salupi-bg to-salupi-accent/70">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[2fr_3fr]">
          <div className="animate-slide-up text-center">
            <h1 className="font-script text-6xl font-bold">
              Salupi Crochet <Heart className="inline" size={32} aria-hidden="true" />
            </h1>
            <p className="mt-3 font-script text-3xl">Creación, color y ternura en un solo lugar</p>
            <p className="mt-3 text-sm">
              Amigurumis, flores, regalos y ahora…<br />¡todos los insumos que necesitas para crear!
            </p>
            <Link to="/catalogo" className="btn-primary mt-5 px-8 text-base">
              <ShoppingCart size={18} aria-hidden="true" /> Comprar Ahora <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-3 items-end gap-3">
            {HERO.map((h, i) => (
              <img
                key={h.src}
                src={h.src}
                alt={h.alt}
                className={`aspect-[3/4] w-full rounded-t-full rounded-b-3xl border-4 border-white object-cover shadow-lg ${i === 1 ? 'md:-translate-y-4' : ''}`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* CATEGORÍAS */}
        <nav aria-label="Categorías" className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CATS.map(([name, pic, to]) => (
            <Link key={name} to={to} className="flex flex-col items-center gap-2 rounded-t-full rounded-b-2xl bg-salupi-accent/60 p-2 pb-3 text-center transition hover:-translate-y-1 hover:bg-salupi-accent">
              <img src={img(pic)} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover" />
              <span className="text-sm font-semibold leading-tight">{name}</span>
            </Link>
          ))}
        </nav>

        {/* BANNERS */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="grid grid-cols-[2fr_3fr] items-stretch overflow-hidden rounded-3xl bg-salupi-accent/70">
            <img src={img('banner-productos')} alt="Ramo de rosas tejidas" loading="lazy" className="h-full w-full object-cover" />
            <div className="p-5 text-center">
              <h2 className="font-script text-3xl font-bold">Nuestros Productos Artesanales</h2>
              <p className="my-3 text-sm">Diseños únicos, tejidos con amor para cada ocasión.</p>
              <Link to="/catalogo" className="btn-primary">Ver Colección <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="grid grid-cols-[3fr_2fr] items-stretch overflow-hidden rounded-3xl bg-salupi-sage/50">
            <div className="p-5 text-center">
              <h2 className="font-script text-3xl font-bold">Insumos de Crochet</h2>
              <p className="my-3 text-sm">Todo lo que necesitas para crear tus propios proyectos</p>
              <Link to="/categoria/insumos" className="btn bg-salupi-olive text-white">Ver Insumos <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <img src={img('banner-insumos')} alt="Hilos y ganchillo" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </section>

        {/* DESTACADOS */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div>
            <Title>Productos Destacados</Title>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {featured.map(([p, image]) => (
                <MiniCard key={p.slug} product={p} image={image} />
              ))}
            </div>
          </div>
          <div>
            <Title>Insumos Destacados</Title>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {supplies.map((p) => (
                <MiniCard key={p.slug} product={p} image={productImage(p)} />
              ))}
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <ul className="grid grid-cols-2 gap-4 rounded-3xl bg-salupi-accent/70 p-5 lg:grid-cols-4">
          {PERKS.map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-3 text-sm font-semibold">
              <Icon size={34} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        {/* NOVEDADES + WHATSAPP */}
        <section className="grid items-center gap-4 md:grid-cols-3">
          <p className="text-center font-script text-4xl font-bold">
            Tejemos sueños,<br />creamos sonrisas <Heart className="inline" size={24} aria-hidden="true" />
          </p>
          <Newsletter />
          <div className="rounded-3xl bg-salupi-sage/50 p-5 text-center">
            <p className="mb-2 font-semibold">Pedidos por WhatsApp</p>
            <a href={contactWhatsAppLink()} target="_blank" rel="noopener" className="btn bg-[#1e8a3a] text-white">
              Escríbenos aquí <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
