import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works under any sub-path,
// e.g. https://param141.github.io/Lawyers-Website/tier1-flagship/
export default defineConfig({
  base: './',
  plugins: [react()],
});
