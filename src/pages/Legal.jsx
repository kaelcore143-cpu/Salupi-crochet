import { MOSTRAR_RESENAS } from '../data/negocio'
import Breadcrumbs from '../components/Breadcrumbs'

// Borrador: describe solo cómo funciona el sitio hoy. La dueña debe revisarlo.
const PAGES = {
  terminos: {
    titulo: 'Términos y Condiciones',
    parrafos: [
      'Los pedidos se arman en el carrito y se confirman por WhatsApp. El sitio no procesa pagos.',
      'Los productos tienen precio fijo. El valor de los personalizados se cotiza y se acuerda por WhatsApp antes de confirmar.',
      'El pago es por transferencia. Un pedido demora de 3 a 5 días; el valor del envío se confirma por WhatsApp según la ciudad.',
      'Cada pieza es tejida a mano, por lo que puede haber pequeñas diferencias frente a las fotos.',
    ],
  },
  privacidad: {
    titulo: 'Política de Privacidad',
    parrafos: [
      MOSTRAR_RESENAS ? 'El carrito y las reseñas se guardan únicamente en tu navegador.' : 'El carrito se guarda únicamente en tu navegador.',
      'Si nos escribes o pides las novedades por WhatsApp, recibimos los datos que envíes en ese mensaje y los usamos para atenderte.',
      'Puedes pedirnos por WhatsApp que eliminemos tus datos.',
    ],
  },
}

export default function Legal({ tipo }) {
  const { titulo, parrafos } = PAGES[tipo]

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
