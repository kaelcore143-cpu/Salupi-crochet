import { trabajoWhatsAppLink } from '../utils/whatsapp'

// Fotos de trabajos hechos: al tocar una se abre WhatsApp con esa foto.
export default function Trabajos({ trabajos }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
      {trabajos.map((t) => (
        <li key={t.id}>
          <a href={trabajoWhatsAppLink(t)} target="_blank" rel="noopener" className="group block">
            <span className="block overflow-hidden rounded-2xl">
              <img
                src={`/fotos/${t.id}-480.webp`}
                srcSet={`/fotos/${t.id}-480.webp 480w, /fotos/${t.id}-960.webp 960w`}
                sizes="(min-width: 1024px) 280px, 50vw"
                width="480"
                height="640"
                alt={`${t.titulo}, tejido a crochet`}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-2.5 block font-semibold leading-snug">{t.titulo}</span>
            <span className="mt-0.5 block text-[0.95rem] font-semibold text-[#1e7f36] underline-offset-4 group-hover:underline">Quiero uno así</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
