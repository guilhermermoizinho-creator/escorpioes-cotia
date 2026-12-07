import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Build "arquivo único": gera um HTML que funciona abrindo direto pelo
 * navegador (file://), sem servidor e sem instalar nada.
 *
 * Para isso o bundle precisa ser IIFE em vez de módulo ES — o navegador
 * bloqueia `<script type="module">` carregado de file:// por CORS.
 *
 * Uso: npm run build:standalone
 */
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist-standalone',
    cssCodeSplit: false,
    // Embute imagens/fontes no próprio bundle
    assetsInlineLimit: 100 * 1024 * 1024,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'app.js',
        assetFileNames: 'app.[ext]',
      },
    },
  },
})
