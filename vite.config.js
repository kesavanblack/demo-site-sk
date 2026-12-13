import { defineConfig } from 'vite'
import { pages, budgets, timelines, services } from './src/data.js'
export default defineConfig({
  server: { proxy: { '/api': 'http://127.0.0.1:8000' } },
  plugins: [
    {
      name: 'site-index',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'routes.json',
          source: JSON.stringify({ pages, budgets, timelines, services: services.map((s) => s.title) }),
        })
      },
    },
  ],
})
