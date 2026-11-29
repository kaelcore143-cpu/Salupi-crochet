import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dominio propio (salupicrochet.com): servimos desde la raíz, no de project-site.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
