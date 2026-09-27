const TOKEN_URL = 'https://api.intra.42.fr/oauth/token';

// Refresh a bit before actual expiry so a slow request never carries a token that dies mid-flight.
const REFRESH_MARGIN_MS = 30_000;

interface Token {
  accessToken: string;
  expiresAt: number;
}

let cached: Token | null = null;
let pending: Promise<Token> | null = null;

if (!process.env.EXPO_PUBLIC_INTRA_UID || !process.env.EXPO_PUBLIC_INTRA_SECRET) {
  throw new Error(
    'Missing EXPO_PUBLIC_INTRA_UID / EXPO_PUBLIC_INTRA_SECRET — check your .env file.',
  );
}

async function requestToken(): Promise<Token> {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.EXPO_PUBLIC_INTRA_UID!,
      client_secret: process.env.EXPO_PUBLIC_INTRA_SECRET!,
    }).toString(),
  });
  if (!res.ok) throw new Error(`Token request failed: ${res.status}`);

  const body = (await res.json()) as { access_token: string; expires_in: number };
  return { accessToken: body.access_token, expiresAt: Date.now() + body.expires_in * 1000 };
}

// One token shared by every call; concurrent callers await the same in-flight request.
export async function getAccessToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cached && Date.now() < cached.expiresAt - REFRESH_MARGIN_MS) {
    return cached.accessToken;
  }
  pending ??= requestToken().finally(() => {
    pending = null;
  });
  cached = await pending;
  return cached.accessToken;
}
