export type ApiErrorKind = 'not_found' | 'network';

const MESSAGES: Record<ApiErrorKind, string> = {
  not_found: 'Login not found. Check the spelling and try again.',
  network: 'Network error. Check your connection and try again.',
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
