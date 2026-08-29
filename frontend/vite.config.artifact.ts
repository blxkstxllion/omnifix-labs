import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import path from 'path'

// One-off build config used ONLY to produce a single-file preview for publishing as a
// hosted Artifact (which can only serve one HTML file, no separate JS/CSS assets). Not
// part of the shipped app — the real deployment uses vite.config.ts and a normal
// multi-chunk build served by a real static host / CDN.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    outDir: 'dist-artifact',
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(import.meta.dirname, 'index.artifact.html'),
      output: {
        inlineDynamicImports: true,
      },
    },
  },
})
