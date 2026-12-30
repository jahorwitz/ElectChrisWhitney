import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves a project site from /<repo>/ and a custom domain from /.
// The deploy workflow passes the right one in BASE_PATH.
const base = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

export default defineConfig({
  base,
  plugins: [react()],
});
