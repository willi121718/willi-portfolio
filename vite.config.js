import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const publicCvPath = '/cv/Willi_Febriansyah_CV.pdf'
const publicCvFile = new URL(`./public${publicCvPath}`, import.meta.url)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.PUBLIC_CV_URL': JSON.stringify(existsSync(publicCvFile) ? publicCvPath : ''),
  },
})
