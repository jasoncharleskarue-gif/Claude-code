import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
  build: {
    rollupOptions: {
      output: {
        // Three.js is the heaviest dependency and only powers the ambient
        // depth layer — keep it out of the critical bundle.
        manualChunks: {
          three: ['three'],
          gsap: ['gsap', 'gsap/ScrollTrigger'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
