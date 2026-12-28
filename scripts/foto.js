// Prepara una foto para la web: npm run foto -- "Flores/original.jpg" ramo-de-tulipanes
import fs from 'node:fs'
import sharp from 'sharp'

const [origen, id] = process.argv.slice(2)
if (!origen || !/^[a-z0-9-]+$/.test(id || '')) {
  console.error('Uso: npm run foto -- "ruta/original.jpg" id-en-minusculas')
  process.exit(1)
}
fs.mkdirSync('public/fotos', { recursive: true })
const base = sharp(origen).rotate()
const chica = (w) => base.clone().resize({ width: w, withoutEnlargement: true })
await chica(480).webp({ quality: 78 }).toFile(`public/fotos/${id}-480.webp`)
await chica(960).webp({ quality: 78 }).toFile(`public/fotos/${id}-960.webp`)
await chica(960).jpeg({ quality: 80, progressive: true }).toFile(`public/fotos/${id}.jpg`)
console.log(`Lista. Úsala en src/data/products.js: imagenes: ['/fotos/${id}-960.webp']`)
