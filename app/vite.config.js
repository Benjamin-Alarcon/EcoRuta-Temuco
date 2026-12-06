import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: '../aplicacion',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const nombre = assetInfo.name?.split('/').pop() ?? 'asset';
          if (/\.(avif|gif|jpe?g|png|svg|webp)$/i.test(nombre)) {
            return `assets/${nombre.toLowerCase()}`;
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
})
