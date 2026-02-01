import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <--- Add this

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <--- Add this
  ],
})// Update vite configuration for better build performance
// Add support for environment variables
// Refactor package dependencies
// Add error handling in build process
// Update README with setup instructions
// Fix build cache issues
