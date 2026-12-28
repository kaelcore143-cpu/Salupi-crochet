import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dominio propio (salupicrochet.com): servimos desde la raíz, no de project-site.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/',
  // al generar el HTML no copiar public/ otra vez
  build: { copyPublicDir: !isSsrBuild },
}))
