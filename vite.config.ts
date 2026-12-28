import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base + hash routing = the production build works from any folder or sub-path.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
