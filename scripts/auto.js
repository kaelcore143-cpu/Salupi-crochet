// Publica sola la web cuando cambian los productos del CRM.
//   npm run auto            la deja vigilando en esta terminal
//   npm run auto:instalar   (Linux) arranca sola cada vez que se enciende el computador
//   npm run auto:quitar     la desinstala
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CRM = (process.env.CRM_URL || 'http://127.0.0.1:4740').replace(/\/+$/, '')
// Dirección de la tienda, para comprobar que el cambio ya se ve
const SITIO = (process.env.SITIO_URL || 'https://salupicrochet.com').replace(/\/+$/, '')
const CADA = Number(process.env.AUTO_SEGUNDOS || 60) * 1000
const NOMBRE = 'salupi-web.service'
const UNIDAD = path.join(os.homedir(), '.config/systemd/user', NOMBRE)
const systemctl = (...args) => execFileSync('systemctl', ['--user', ...args], { stdio: 'inherit' })

function instalar() {
  if (process.platform !== 'linux') throw new Error('Por ahora el arranque automático solo está en Linux.')
  // Las comillas protegen rutas con espacios; %% es un % literal para systemd
  const q = (v) => `"${v.replace(/%/g, '%%').replace(/"/g, '\\"')}"`
  fs.mkdirSync(path.dirname(UNIDAD), { recursive: true })
  fs.writeFileSync(
    UNIDAD,
    `[Unit]
Description=Publica en la web los productos del CRM de Salupi

[Service]
WorkingDirectory=${RAIZ.replace(/%/g, '%%')}
Environment=${q(`PATH=${path.dirname(process.execPath)}:${process.env.PATH}`)}
Environment=${q(`CRM_URL=${CRM}`)}
ExecStart=${q(process.execPath)} ${q(path.join(RAIZ, 'scripts/auto.js'))}
Restart=always
RestartSec=30

[Install]
WantedBy=default.target
`,
  )
  systemctl('daemon-reload')
  systemctl('enable', NOMBRE)
  systemctl('restart', NOMBRE)
  console.log(`Listo. Para ver qué está haciendo: journalctl --user -u ${NOMBRE} -f`)
}

function quitar() {
  systemctl('disable', '--now', NOMBRE)
  fs.rmSync(UNIDAD, { force: true })
  systemctl('daemon-reload')
  console.log('Quitado. La web ya no se publica sola.')
}

async function catalogo() {
  try {
    const res = await fetch(`${CRM}/catalog.json`, { signal: AbortSignal.timeout(10000) })
    return res.ok ? JSON.stringify((await res.json()).cards) : null
  } catch {
    return null // CRM cerrado: se vuelve a mirar después
  }
}

/** Notificación de escritorio; en la terminal y el registro queda siempre el mensaje. */
function avisar(texto) {
  console.log(texto)
  if (process.platform === 'linux') spawnSync('notify-send', ['Salupi Crochet', texto])
}

const enviado = () => {
  try {
    return execFileSync('git', ['rev-parse', '@{u}'], { cwd: RAIZ, encoding: 'utf8' }).trim()
  } catch {
    return null
  }
}

/** Espera (máximo 10 minutos) a que la web publicada tenga la versión que se envió. */
async function esperarEnLinea() {
  const version = fs.readFileSync(path.join(RAIZ, 'public/crm-version.txt'), 'utf8').trim()
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${SITIO}/crm-version.txt?t=${Date.now()}`, { signal: AbortSignal.timeout(10000) })
      if (res.ok && (await res.text()).trim() === version) return avisar('Listo: el cambio ya se ve en la web.')
    } catch {
      // sin internet por un momento: se vuelve a mirar
    }
    await new Promise((ok) => setTimeout(ok, 15000))
  }
  avisar('Se envió, pero la web aún no muestra el cambio. Revisa la pestaña Actions en GitHub.')
}

async function vigilar() {
  let fallo = false
  let anterior = null
  let publicado = null
  console.log(`Vigilando el CRM en ${CRM}.`)
  for (;;) {
    const actual = await catalogo()
    // Espera a que dos revisiones seguidas coincidan, para no publicar a medio editar
    if (actual !== null && actual === anterior && actual !== publicado) {
      const antes = enviado()
      const r = spawnSync(process.execPath, [path.join(RAIZ, 'scripts/desde-crm.js'), '--publicar'], {
        cwd: RAIZ,
        stdio: 'inherit',
        // Sin clave guardada es mejor fallar y reintentar que quedarse preguntando
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      })
      if (r.status === 0) {
        publicado = actual
        fallo = false
        if (enviado() !== antes) await esperarEnLinea()
      } else {
        console.error('No se pudo publicar. Reintento en la próxima revisión.')
        if (!fallo) avisar('No se pudo publicar en la web. Se volverá a intentar.')
        fallo = true
      }
    }
    anterior = actual
    await new Promise((ok) => setTimeout(ok, CADA))
  }
}

if (process.argv.includes('--instalar')) instalar()
else if (process.argv.includes('--quitar')) quitar()
else await vigilar()
