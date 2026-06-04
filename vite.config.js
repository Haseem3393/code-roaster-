import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { roastApiProxy } from './vite-plugin-roast-api.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), roastApiProxy()],
})
