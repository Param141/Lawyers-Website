import { defineConfig } from 'vite';

// No UI framework: plain TypeScript keeps the JS bundle small.
// Relative base so the built site works under any sub-path,
// e.g. https://param141.github.io/Lawyers-Website/tier3-essentials/
export default defineConfig({
  base: './',
});
