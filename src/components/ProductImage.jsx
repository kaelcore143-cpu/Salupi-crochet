import { useEffect, useRef, useState } from 'react'
import { PLACEHOLDER_IMAGE } from '../data/index'

// Imagen de producto con skeleton mientras carga + fallback placeholder si falla.
// `alt` siempre presente (accesibilidad); vacío '' solo para decorativas.
export default function ProductImage({ src, alt = '', className = '', loading = 'lazy', style }) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)
  const ref = useRef(null)
  // si la foto cargó (o falló) antes de que React tomara la página, onLoad ya no se dispara
  useEffect(() => {
    const img = ref.current
    if (!img?.complete) return
    if (!img.naturalWidth) setErrored(true)
    setLoaded(true)
  }, [])
  const actual = !src || errored ? PLACEHOLDER_IMAGE : src

  return (
    <span className="relative block h-full w-full" style={style}>
      {!loaded && <span className="skeleton absolute inset-0" aria-hidden="true" />}
      <img
        ref={ref}
        src={actual}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setErrored(true)
          setLoaded(true)
        }}
      />
    </span>
  )
}
