import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // The server bundle only feeds scripts/prerender.mjs, so it needs no static files.
  build: { copyPublicDir: !isSsrBuild },
}));
