import { contactWhatsAppLink } from '../utils/whatsapp'

// Burbuja flotante de WhatsApp, siempre visible.
export default function WhatsAppBubble() {
  return (
    <a
      href={contactWhatsAppLink()}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#F1C7C3] text-[#6D4334] shadow-lg transition-transform hover:scale-110 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salupi-brown"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.098-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.834h-.004c-1.91 0-3.795-.504-5.447-1.457l-.389-.231-4.039 1.06 1.078-3.933-.253-.399c-.997-1.582-1.524-3.422-1.524-5.327 0-5.535 4.503-10.038 10.039-10.038 5.534 0 10.038 4.503 10.038 10.038 0 5.536-4.504 10.039-10.038 10.039" />
      </svg>
      {/* tooltip */}
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-salupi-brown px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
        ¡Escríbenos!
      </span>
    </a>
  )
}
