import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const serverDir = fileURLToPath(new URL('../server', import.meta.url))
  const { PORT = '3000' } = loadEnv(mode, serverDir, '')
  return {
    plugins: [vue()],
    server: { proxy: { '/api': 'http://127.0.0.1:' + PORT } },
  }
})
