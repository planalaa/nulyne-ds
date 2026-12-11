import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// The app lives in sandbox/, but imports build/css/ and the fonts in the root
// node_modules/, so the dev server may read the whole project folder (and nothing above it).
const sandboxDir = fileURLToPath(new URL('.', import.meta.url));
const projectDir = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  root: sandboxDir,
  plugins: [react()],
  server: { port: 5173, strictPort: true, fs: { allow: [projectDir] } },
});
