import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),tailwindcss(),],
     server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/auth': process.env.VITE_BACKEND_URL || 'http://localhost:3000',
    },
  },
 
})
