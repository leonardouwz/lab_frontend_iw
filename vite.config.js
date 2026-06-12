import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_TARGET = 'https://sisacad-enrollments-backend.vercel.app'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy de desarrollo: el navegador llama a /api/* (mismo origen) y Vite
    // reenvía la petición al backend del lado servidor, evitando CORS.
    proxy: {
      '/api': {
        target: API_TARGET,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/restful'),
      },
    },
  },
})
