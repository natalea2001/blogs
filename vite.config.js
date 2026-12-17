
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        betoGar: resolve(process.cwd(), 'projetos/beto-gar.html'),
      },
    },
  },
})
