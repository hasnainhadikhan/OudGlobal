import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Separate Vite app for the admin panel. Reuses the root node_modules.
// Run with:  npm run dev:admin   (serves on http://localhost:5175)
export default defineConfig({
  root: path.resolve(__dirname, 'admin'),
  plugins: [react()],
  server: {
    port: 5175,
  },
  build: {
    outDir: path.resolve(__dirname, 'dist-admin'),
    emptyOutDir: true,
  },
});
