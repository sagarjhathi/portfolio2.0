import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Served from https://sagarjhathi.github.io/portfolio2.0/ on GitHub Pages.
  base: process.env.BASE_PATH ?? '/portfolio2.0/',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1000, // HeroScene (three.js) is lazy-loaded on large screens only
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined
          if (id.includes("three") || id.includes("@react-three")) return undefined
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion"
          if (id.includes("@radix-ui") || id.includes("cmdk")) return "radix"
          if (id.includes("react-router")) return "router"
          if (id.includes("react-dom") || id.includes("/react/") || id.includes("scheduler")) return "react"
          return undefined
        },
      },
    },
  },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
