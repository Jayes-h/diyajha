import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from the domain root everywhere:
// GitHub Pages with the custom domain https://diyajha.in (see public/CNAME).
const base = '/';

export default defineConfig(() => ({
  base,
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    open: false,
  },
  preview: {
    port: 3000,
  },
}));
