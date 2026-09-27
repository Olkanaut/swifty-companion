// Ad-hoc verification against the live 42 API, using the app's real modules
// (not reimplemented logic). Not part of the app; run manually:
//   node --env-file=.env scripts/test-token.mjs

import { apiFetch } from '../src/api/apiFetch.ts';
import { ApiError } from '../src/api/errors.ts';
import { getAccessToken } from '../src/api/token.ts';

let tokenRequests = 0;
let inject401Once = false;
const origFetch = globalThis.fetch;
globalThis.fetch = (url, ...rest) => {
  const href = String(url);
  if (href.includes('oauth/token')) tokenRequests++;
  else if (inject401Once) {
    inject401Once = false;
    return Promise.resolve(new Response(null, { status: 401 }));
  }
  return origFetch(url, ...rest);
};

// getAccessToken: dedupe, cache reuse, forced refresh
const [t1, t2, t3, t4, t5] = await Promise.all(Array.from({ length: 5 }, () => getAccessToken()));
console.log(
  'dedupe ok:',
  [t2, t3, t4, t5].every((t) => t === t1),
  '| token requests:',
  tokenRequests,
);

await getAccessToken();
console.log('cache reused, still:', tokenRequests, 'token requests');

const before = tokenRequests;
await getAccessToken(true);
console.log('force refresh triggered a request:', tokenRequests === before + 1);

// apiFetch: real 404 mapping
try {
  await apiFetch('/users/this-login-should-not-exist-xyz');
  console.log('not_found mapping: FAILED (did not throw)');
} catch (e) {
  console.log('not_found mapping:', e instanceof ApiError && e.kind === 'not_found');
}

// apiFetch: a transport-level 401 is retried once with a fresh token, transparently
inject401Once = true;
const beforeRetryTest = tokenRequests;
const campus = await apiFetch('/campus/1');
console.log(
  'retried through a 401:',
  campus.name === 'Paris' && tokenRequests === beforeRetryTest + 1,
);
