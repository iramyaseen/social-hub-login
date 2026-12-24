/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mockAuthApi } from './vite/mockAuthApi.ts'

export default defineConfig({
  plugins: [react(), mockAuthApi()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
