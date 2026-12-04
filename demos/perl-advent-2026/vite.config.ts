import { defineConfig } from 'vite'
import { barefoot } from '@barefootjs/mojolicious/vite'

export default defineConfig({
  // URL prefix the compiled templates use for <script src>.
  base: '/bf/',
  publicDir: false,
  build: { outDir: 'public/bf', emptyOutDir: true },
  plugins: barefoot({ components: ['components'], templates: 'dist/templates' }),
})
