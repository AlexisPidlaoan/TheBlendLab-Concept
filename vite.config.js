import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite configuration for The Blend Lab luxury perfume storefront MVP.
 * - Exposes both `VITE_` and `NEXT_PUBLIC_` env prefixes so Supabase keys
 *   work seamlessly across local Vite `.env` and Vercel dashboards.
 * - Outputs production builds to /dist.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
