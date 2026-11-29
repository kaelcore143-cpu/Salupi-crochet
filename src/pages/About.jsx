import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'
import BrandImg from '../components/BrandImg'

const TIMELINE = [
  { icon: '/lana.svg', alt: 'Lana', titulo: 'Inicio del sueño', dataImg: '/salupi-logo-rosado.jpg' },
  { icon: '/flor.svg', alt: 'Flor', titulo: 'Primer muñeco', dataImg: '/salupi-logo-rosado.jpg' },
  { icon: '/corazon.svg', alt: 'Corazón', titulo: 'Primer cliente', dataImg: '/salupi-logo-rosado.jpg' },
  { icon: '/salupi-logo-rosado.jpg', alt: 'Salupi', titulo: 'Hoy comunidad', dataImg: '/salupi-logo-rosado.jpg' },
]

export default function About() {
  useSeo({ title: 'Nuestra historia', description: 'Salupi Crochet nació del amor por los detalles, la paciencia y la magia de crear algo único con nuestras propias manos.' })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Nuestra historia' }]} />

      <div className="mb-8 flex items-center gap-4">
        <BrandImg src="/salupi-icon.svg" alt="Salupi" className="h-20 w-auto object-contain" hiddenIfMissing />
        <h1 className="section-title">Nuestra historia</h1>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-2">
        <BrandImg src="/salupi-logo.jpeg" alt="Salupi tejiendo" className="mx-auto w-full max-w-xs object-contain" hiddenIfMissing />
        <div>
          <p className="text-salupi-brown/90">
            Salupi Crochet nació del amor por los detalles, la paciencia y la magia de crear algo único con nuestras
            propias manos. Cada puntada era una forma de expresión, una manera de transformar simples materiales en
            piezas llenas de vida.
          </p>
          <p className="mt-4 text-lg font-medium text-salupi-brown">Cuentos que cobran vida. Cada creación tiene historia.</p>
        </div>
      </div>

      {/* timeline */}
      <section className="mt-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((t) => (
            <div key={t.titulo} className="card flex flex-col items-center gap-3 p-5 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-salupi-accent/30">
                <BrandImg src={t.icon} alt={t.alt} className="h-9 w-9 object-contain" hiddenIfMissing />
              </span>
              <h2 className="font-serif text-lg text-salupi-brown">{t.titulo}</h2>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-4 flex justify-center">
        <span className="flex h-10 w-10 items-center justify-center">
          <BrandImg src="/salupi-logo.jpeg" alt="Lana" className="h-9 object-contain" hiddenIfMissing />
        </span>
      </div>
    </div>
  )
}
