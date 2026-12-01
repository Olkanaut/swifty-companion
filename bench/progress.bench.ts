import { describe, test } from 'vitest';
import * as progress from '../src/lib/progress';

// Local bindings skip the module runner's export getters inside the hot loop.
const { levelProgress, skillProgress } = progress;

// Levels spread over the whole range, including values past both caps.
const LEVELS = Array.from({ length: 1000 }, (_, i) => ((i * 37) % 3500) / 100);

describe('progress', () => {
  test('1000 levels', async ({ bench }) => {
    await bench.compare(
      bench('levelProgress', () => {
        let total = 0;
        for (const level of LEVELS) total += levelProgress(level);
        return total;
      }),
      bench('skillProgress', () => {
        let total = 0;
        for (const level of LEVELS) total += skillProgress(level);
        return total;
      }),
    );
  });
});
