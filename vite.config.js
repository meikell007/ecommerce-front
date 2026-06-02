import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ID del API Gateway (actualizar si se regenera el stack CDK)
const API_ID = '7f6002d7';
const API_PREFIX = `/restapis/${API_ID}/prod/_user_request_`;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // El proxy reescribe /api/... → API Gateway (mismo patrón que nginx en Docker)
    // Ej: /api/users/001/dashboard → http://localhost:4566/restapis/{id}/prod/_user_request_/users/001/dashboard
    proxy: {
      '/api': {
        target: 'http://localhost:4566',
        changeOrigin: true,
        rewrite: (path) => API_PREFIX + path.replace(/^\/api/, ''),
      },
    },
  },
})
