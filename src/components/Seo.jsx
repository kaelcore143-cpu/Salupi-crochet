import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoDe, tituloCompleto } from '../data/seo'
import { SITE_URL } from '../data/negocio'

const poner = (sel, attr, v) => document.head.querySelector(sel)?.setAttribute(attr, v)

// El HTML ya trae estos datos (scripts/prerender.js); esto los actualiza al navegar.
export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const p = seoDe(pathname)
    const url = SITE_URL + p.ruta
    document.title = tituloCompleto(p)
    poner('meta[name="description"]', 'content', p.description)
    poner('meta[name="robots"]', 'content', p.noindex ? 'noindex' : 'index,follow')
    poner('link[rel="canonical"]', 'href', url)
    poner('meta[property="og:title"]', 'content', tituloCompleto(p))
    poner('meta[property="og:description"]', 'content', p.description)
    poner('meta[property="og:url"]', 'content', url)
  }, [pathname])
  return null
}
