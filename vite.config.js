import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' = look for files next to the page, so the app works at any address (see src/appUrl.js)
  base: './',
})
