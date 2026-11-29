import { useState } from 'react'

// Imagen de marca (logo, mascota...). Si aún no está disponible, no rompe la maqueta.
export default function BrandImg({ src, alt = '', className = '', height, hiddenIfMissing = true, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed && hiddenIfMissing) return null
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      height={height}
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
