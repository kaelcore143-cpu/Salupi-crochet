import { PIEZAS } from '../data/piezas'

// Recorte decorativo de un tejido (public/piezas)
export default function Pieza({ id, alt = '', className = '', prioridad = false }) {
  const [width, height] = PIEZAS[id]
  return (
    <img
      src={`/piezas/${id}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading={prioridad ? 'eager' : 'lazy'}
      decoding="async"
      className={`pieza ${className}`}
    />
  )
}
