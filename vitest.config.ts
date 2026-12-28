import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    css: false,
    coverage: {
      provider: 'v8',
      include: [
        'src/if/if.tsx',
        'src/if/when.tsx',
        'src/if/else-when.tsx',
        'src/if/else.tsx',
        'src/if/utils/if-branch-type-utils.ts',
        'src/if/utils/if-render-utils.ts',
        'src/switch/switch.tsx',
        'src/switch/case.tsx',
        'src/switch/default-case.tsx',
        'src/switch/utils/switch-cases-utils.ts',
        'src/switch/types/guards/switch-case-value.ts',
        'src/shared/types/guards/is-defined.ts',
      ],
      reporter: ['text', 'json-summary'],
      thresholds: {
        perFile: true,
        lines: 100,
        statements: 100,
        branches: 100,
        functions: 100,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@test': path.resolve(__dirname, './test'),
    },
  },
});
