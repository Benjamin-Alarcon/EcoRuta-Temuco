import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function obtenerRutasPublicadas() {
  const { rutas } = JSON.parse(readFileSync(new URL('./db.json', import.meta.url), 'utf8'))

  // Solo estos campos del catálogo se incluyen en el sitio público.
   return rutas.map(({
    id, nombre, imagen, alt, imagenUbicacion, altUbicacion,
    distanciaKm, dificultad, accesible, descripcion,
  }) => ({
    id,
    nombre,
    imagen,
    alt,
    imagenUbicacion,
    altUbicacion,
    distanciaKm,
    dificultad,
    accesible,
    descripcion,
  }))
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: './',
  plugins: [react()],
  server: {
    fs: { allow: [fileURLToPath(new URL('../', import.meta.url))] },
  },
  define: command === 'build'
    ? { 'import.meta.env.RUTAS_PUBLICADAS': JSON.stringify(obtenerRutasPublicadas()) }
    : {},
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
}))
