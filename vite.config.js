import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Todo-App-React/' // <--- esta línea es clave para GitHub Pages
})
