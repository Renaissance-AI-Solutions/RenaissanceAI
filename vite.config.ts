import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { staticHead } from './vite.static-head.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    staticHead(),
  ],
})
