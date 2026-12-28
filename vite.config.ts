import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const isPreactBuild = process.env.PREACT_BUILD === '1';

export default defineConfig({
  plugins: isPreactBuild ? [] : [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@test': path.resolve(__dirname, './test'),
      ...(isPreactBuild
        ? {
            react: 'preact/compat',
            'react-dom': 'preact/compat',
            'react/jsx-runtime': 'preact/jsx-runtime',
          }
        : {}),
    },
  },
  build: {
    outDir: isPreactBuild ? 'dist/preact' : 'dist',
    emptyOutDir: !isPreactBuild,
    lib: {
      entry: path.resolve(
        __dirname,
        isPreactBuild ? 'src/preact.ts' : 'src/index.ts',
      ),
      name: 'ReactConditionals',
      formats: ['es', 'cjs'],
      fileName: 'index',
    },
    rollupOptions: {
      external: isPreactBuild
        ? ['preact', 'preact/compat', 'preact/jsx-runtime']
        : ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
});
