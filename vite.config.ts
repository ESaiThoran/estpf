import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path' // Import Node.js path module

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/estpf/' : '/',
  build: {
    outDir: 'dist', // default, but explicitly set for clarity
    sourcemap: false,
  },
  server: {
    port: 8080, // local dev port
    open: true, // auto-open browser on npm run dev
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src') // Resolve @ to src
    }
  }
})