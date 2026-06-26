import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On build (GitHub Pages) serve under /portfolio/; on dev serve under /.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/portfolio/' : '/',
  server: { open: true },
}))
