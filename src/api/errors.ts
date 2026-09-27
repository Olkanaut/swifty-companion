export type ApiErrorKind = 'not_found' | 'network' | 'rate_limited' | 'server';

const MESSAGES: Record<ApiErrorKind, string> = {
  not_found: 'Login not found. Check the spelling and try again.',
  network: 'Network error. Check your connection and try again.',
  rate_limited: 'Too many requests. Wait a moment and try again.',
  server: 'The 42 API is having issues. Try again later.',
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(kind: ApiErrorKind) {
    super(MESSAGES[kind]);
    this.kind = kind;
  }
}

export const errorMessage = (error: unknown) =>
  error instanceof ApiError ? error.message : 'Something went wrong. Try again.';
