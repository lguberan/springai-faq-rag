import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              // Cache the shared React runtime separately from application code.
              // Leave route-specific dependencies in their lazy-loaded chunks.
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
  server: {
      proxy: {
        '/api': 'http://localhost:8080',
        //  changeOrigin: true,
      },
    },
})
