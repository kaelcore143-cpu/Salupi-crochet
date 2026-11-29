import { useEffect } from 'react'

const SITE = 'Salupi Crochet'
const DEFAULT_DESC =
  'Salupi Crochet — Tejidos hechos a mano con amor. Cuentos que cobran vida.'

function upsert(attr, name, content) {
  if (content == null) return
  let el = document.head.querySelector(`[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// SEO por página sin dependencias extra.
export default function useSeo({ title, description, image, canonical } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : SITE
    document.title = fullTitle
    upsert('name', 'description', description || DEFAULT_DESC)
    upsert('property', 'og:title', fullTitle)
    upsert('property', 'og:description', description || DEFAULT_DESC)
    if (image) upsert('property', 'og:image', image)

    let link = document.head.querySelector('link[rel="canonical"]')
    if (canonical) {
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonical)
    }
  }, [title, description, image, canonical])
}
