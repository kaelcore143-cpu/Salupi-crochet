import useSeo from '../hooks/useSeo'
import Breadcrumbs from '../components/Breadcrumbs'

// Borrador: describe solo cómo funciona el sitio hoy. La dueña debe revisarlo.
const PAGES = {
  terminos: {
    titulo: 'Términos y Condiciones',
    parrafos: [
      'Los pedidos se arman en el carrito y se confirman por WhatsApp. El sitio no procesa pagos.',
      'El precio, la forma de pago, el tiempo de elaboración y el envío se acuerdan por WhatsApp antes de confirmar.',
      'Cada pieza es tejida a mano, por lo que puede haber pequeñas diferencias frente a las fotos.',
    ],
  },
  privacidad: {
    titulo: 'Política de Privacidad',
    parrafos: [
      'El carrito y las reseñas se guardan únicamente en tu navegador.',
      'Si nos escribes o pides las novedades por WhatsApp, recibimos los datos que envíes en ese mensaje y los usamos para atenderte.',
      'Puedes pedirnos por WhatsApp que eliminemos tus datos.',
    ],
  },
}

export default function Legal({ tipo }) {
  const { titulo, parrafos } = PAGES[tipo]
  useSeo({ title: titulo, description: `${titulo} de Salupi Crochet.` })

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs items={[{ label: titulo }]} />
      <div className="card space-y-4 p-8">
        <h1 className="section-title">{titulo}</h1>
        {parrafos.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </div>
  )
}
