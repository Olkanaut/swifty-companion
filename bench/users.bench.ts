import { describe, test } from 'vitest';
import * as users from '../src/api/users';
import { LARGE_USER, SMALL_USER, rawSuggestions, rawUser, stubFetch } from './fixtures';

// Keyed by the path after the API base URL; every search query shares one body.
const responses = new Map<string, string>([
  ['/users/small', JSON.stringify(rawUser('small', SMALL_USER))],
  ['/users/large', JSON.stringify(rawUser('large', LARGE_USER))],
  ['/users?', JSON.stringify(rawSuggestions('jdo', 8))],
]);

// Local bindings skip the module runner's export getters on every call.
const { fetchUser, searchUsers } = users;

stubFetch((url) => {
  const path = url.slice(url.indexOf('/v2') + 3);
  return responses.get(path.startsWith('/users?') ? '/users?' : path)!;
});

describe('fetchUser', () => {
  test('profile size', async ({ bench }) => {
    await bench.compare(
      bench('first-year student', async () => {
        await fetchUser('small');
      }),
      bench('veteran student', async () => {
        await fetchUser('large');
      }),
    );
  });
});

describe('searchUsers', () => {
  test('login prefix', async ({ bench }) => {
    await bench('8 suggestions', async () => {
      await searchUsers('jdo');
    }).run();
  });
});
