// Bundles slides/mount.ts (and the component it hydrates) for the Peitho deck.
// Separate from vite.config.ts so the app's own build stays untouched.
import { defineConfig } from 'vite'
import { barefoot } from '@barefootjs/mojolicious/vite'

export default defineConfig({
  base: './',
  publicDir: false,
  build: {
    outDir: 'slides/.build/client',
    emptyOutDir: true,
    rollupOptions: {
      input: { 'slide-mount': 'slides/mount.ts' },
      output: { entryFileNames: '[name].js' },
    },
  },
  plugins: barefoot({ components: ['components'], templates: 'slides/.build/templates' }),
})
