import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(process.cwd(), 'src') },
      { find: '/src', replacement: path.resolve(process.cwd(), 'src') }
    ]
  },
  base: './',
  server: {
    fs: {
      allow: [process.cwd()] // Cho phép serve file trong thư mục hiện tại
    }
  }
})
