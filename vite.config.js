import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite configuration for the luxury perfume storefront MVP.
 * - Uses @vitejs/plugin-react for fast JSX refresh.
 * - Uses @tailwindcss/vite (Tailwind CSS v4) for utility styling and design tokens.
 * - Outputs production builds to /dist, matching firebase.json Hosting config.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
