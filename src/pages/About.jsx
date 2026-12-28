import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Pieza from '../components/Pieza'

export default function About() {
  return (
    <div className="caja grid items-center gap-10 py-10 md:grid-cols-[3fr_2fr]">
      <div>
        <Breadcrumbs items={[{ label: 'Sobre Nosotros' }]} />
        <h1 className="font-script text-5xl leading-none sm:text-6xl">Sobre Nosotros</h1>
        <div className="mt-5 max-w-prose space-y-4 text-lg">
          <p>Salupi Crochet nació del amor por los detalles, la paciencia y la magia de crear algo único con nuestras propias manos.</p>
          <p>Cada puntada era una forma de expresión, una manera de transformar simples materiales en piezas llenas de vida.</p>
          <p className="font-bold">Detalles tejidos que perduran.</p>
        </div>
        <Link to="/catalogo" className="btn-primary mt-7">Ver productos</Link>
      </div>
      <div className="arco pointer-events-none mx-auto w-72 px-8 pt-16"><Pieza id="lampara" prioridad className="mx-auto h-80 w-auto" /></div>
    </div>
  )
}
