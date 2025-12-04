import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test/' // <- REPLACE with your repository name (e.g. '/aurora/')
})
