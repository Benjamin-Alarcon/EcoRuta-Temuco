import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => {
  const catalogo = command === 'build'
    ? JSON.parse(readFileSync(new URL('./db.json', import.meta.url), 'utf8'))
    : null

  return {
    base: './',
    plugins: [react()],
    define: {
      'import.meta.env.CATALOGO_PUBLICO': JSON.stringify(catalogo && {
        rutas: catalogo.rutas,
        emprendimientos: catalogo.emprendimientos.map(({
          id, nombre, correo, descripcion, numero, sitio, rutaVinculada,
        }) => ({ id, nombre, correo, descripcion, numero, sitio, rutaVinculada })),
      }),
    },
    build: {
      outDir: '../aplicacion',
      emptyOutDir: true,
    },
  }
})
