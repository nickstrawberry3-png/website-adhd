import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// The homepage, programme, quiz and free pages are built by Vite. Every other page lives in
// public/ and is copied to the site unchanged, alongside CNAME.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  appType: 'mpa',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        programme: fileURLToPath(new URL('./work-with-me/index.html', import.meta.url)),
        quiz: fileURLToPath(new URL('./quiz/index.html', import.meta.url)),
        free: fileURLToPath(new URL('./free/index.html', import.meta.url)),
        practitioners: fileURLToPath(new URL('./recommended-practitioners/index.html', import.meta.url)),
        // The homepage as it was before the redesign went live (12 Dec 2026). Backup, noindex.
        old: fileURLToPath(new URL('./old/index.html', import.meta.url)),
        oldProgramme: fileURLToPath(new URL('./old/work-with-me/index.html', import.meta.url)),
        // Preview of the redesign (Dec 2026), not linked from the live pages.
        newHome: fileURLToPath(new URL('./new/index.html', import.meta.url)),
        newProgramme: fileURLToPath(new URL('./new/work-with-me/index.html', import.meta.url)),
      },
    },
  },
})
