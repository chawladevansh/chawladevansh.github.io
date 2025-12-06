import {defineConfig} from 'vite';

export default defineConfig({
  root: './',
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: './index.html',
        projects: './projects/index.html',
        blog: './blog/index.html',
      },
    },
  },
  server: {
    port: 5500,
    open: true,
  },
});
