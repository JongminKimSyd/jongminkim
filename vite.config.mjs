import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const githubPagesDirectory = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', 'JongminKimSyd.github.io');

export default defineConfig({
  optimizeDeps: {
    entries: ['index.html'],
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
  plugins: [
    react({
      include: /\.[jt]sx?$/,
      babel: {
        presets: [['@babel/preset-react', { runtime: 'automatic' }]],
      },
    }),
  ],
  build: {
    outDir: githubPagesDirectory,
    emptyOutDir: false,
  },
});
