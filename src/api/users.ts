import type { User } from '@/types';
import { ApiError } from './errors';
import { MOCK_USERS } from './mockUsers';

const MOCK_LATENCY_MS = 600;
const usersByLogin = new Map(MOCK_USERS.map((user) => [user.login, user]));

// Mock implementation (step 1): the login "offline" simulates a network failure.
export async function fetchUser(login: string): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (login === 'offline') throw new ApiError('network');

  const user = usersByLogin.get(login);
  if (!user) throw new ApiError('not_found');
  return user;
}
