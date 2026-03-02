import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Face_recognition/',   // 👈 VERY IMPORTANT
  plugins: [react()],
})
