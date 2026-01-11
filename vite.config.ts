import { defineConfig, searchForWorkspaceRoot } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This tells Vite: "@" points to the "client" folder
      "@": path.resolve(__dirname, "./client"),
    },
  },
  server: {
    fs: {
      // This allows serving files from the root directory
      allow: [
        searchForWorkspaceRoot(process.cwd()),
      ],
    },
  },
})