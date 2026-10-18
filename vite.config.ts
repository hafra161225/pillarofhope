import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { programs } from './src/data/programs';
import { stories } from './src/data/stories';

const pageFolders = [
  'about',
  'contact',
  'donate',
  'volunteer',
  'stories',
  'our-programs',
  'gallery',
  'admin',
  'home',
  ...stories.map((story) => `stories/${story.slug}`),
  ...programs.map((program) => `our-programs/${program.slug}`),
];

function spaFallbackPages(): Plugin {
  return {
    name: 'spa-fallback-pages',
    apply: 'build',
    writeBundle() {
      const dist = path.resolve('dist');
      const indexPath = path.join(dist, 'index.html');
      for (const route of pageFolders) {
        const directory = path.join(dist, route);
        mkdirSync(directory, { recursive: true });
        copyFileSync(indexPath, path.join(directory, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaFallbackPages()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8081',
      },
    },
  },
});
