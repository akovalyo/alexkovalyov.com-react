import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          router: ['react-router-dom'],
          firebase: ['firebase/app', 'firebase/database'],
          motion: ['framer-motion'],
          markdown: ['react-markdown', 'remark-gfm', 'remark-breaks', 'rehype-raw'],
        },
      },
    },
    chunkSizeWarningLimit: 1500,
  },
})
