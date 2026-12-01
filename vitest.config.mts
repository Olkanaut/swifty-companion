import { fileURLToPath } from 'node:url';
import codspeedPlugin from '@codspeed/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [codspeedPlugin()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    // src/api/token.ts refuses to load without credentials. Benchmarks never
    // reach the network (fetch is stubbed), so placeholder values are enough.
    env: {
      EXPO_PUBLIC_INTRA_UID: 'bench-uid',
      EXPO_PUBLIC_INTRA_SECRET: 'bench-secret',
    },
    benchmark: {
      include: ['bench/**/*.bench.ts'],
    },
  },
});
