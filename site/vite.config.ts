import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset URLs work under any GitHub Pages sub-path; routing is hash-based.
  base: './',
  plugins: [react()],
});
