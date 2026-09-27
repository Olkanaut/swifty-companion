import { ApiError } from './errors';
import { getAccessToken } from './token';

const BASE_URL = 'https://api.intra.42.fr/v2';

// 400/403/422 mean our own request is wrong (bad params or scope), not a runtime
// condition a user can hit from this read-only app — bucketed with 500 as 'server'.
function errorForStatus(status: number): ApiError {
  if (status === 404) return new ApiError('not_found');
  if (status === 429) return new ApiError('rate_limited');
  return new ApiError('server');
}

// retryOn401 caps the retry at one attempt; it's an internal recursion guard,
// never a caller-facing option, so it stays out of apiFetch's public signature.
async function request<T>(path: string, retryOn401: boolean): Promise<T> {
  const token = await getAccessToken().catch(() => {
    throw new ApiError('network');
  });

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => {
    throw new ApiError('network');
  });

  if (res.status === 401 && retryOn401) {
    await getAccessToken(true);
    return request<T>(path, false);
  }
  if (!res.ok) throw errorForStatus(res.status);

  return res.json() as Promise<T>;
}

export const apiFetch = <T>(path: string) => request<T>(path, true);
