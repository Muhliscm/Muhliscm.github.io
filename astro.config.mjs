import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://muhliscm.github.io',
  vite: { plugins: [tailwindcss()] },
});
