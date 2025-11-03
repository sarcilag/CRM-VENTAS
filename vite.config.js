import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  // Base URL: Dynamic based on environment
  // - GitHub Pages (production): /CRM-VENTAS/
  // - PR Preview: /CRM-VENTAS/pr-{number}/
  base: process.env.VITE_BASE || '/CRM-VENTAS/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
