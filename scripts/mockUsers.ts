// Canned fixtures for exercising the UI or writing test scripts without hitting
// the live 42 API. Not used by the app itself (see src/api/users.ts for that).
import type { User } from '@/types';
import { ApiError } from '../src/api/errors';

export const MOCK_USERS: User[] = [
  {
    login: 'test-jdoe',
    email: 'jdoe@student.42.fr',
    phone: '+33 6 12 34 56 78',
    imageUrl: null,
    location: 'c1r2s3',
    wallet: 120,
    level: 21.42,
    status: 'active',
    skills: [
      { name: 'Rigor', level: 16.4 },
      { name: 'Algorithms & AI', level: 12.8 },
      { name: 'Unix', level: 9 },
      { name: 'Network & system administration', level: 7.1 },
    ],
    projects: [
      { id: 1, name: 'libft', validated: true },
      { id: 2, name: 'born2beroot', validated: true },
      { id: 3, name: 'philosophers', validated: false },
      { id: 4, name: 'minishell', validated: true },
    ],
    achievements: [{ id: 1, name: 'Early bird', description: 'Logged in before 7am' }],
  },
  {
    login: 'test-asmith',
    email: 'asmith@student.42.fr',
    phone: null,
    imageUrl: null,
    location: null,
    wallet: 15,
    level: 9.85,
    status: 'alumni',
    skills: [
      { name: 'Unix', level: 8.3 },
      { name: 'Rigor', level: 6.5 },
    ],
    projects: [
      { id: 1, name: 'libft', validated: true },
      { id: 2, name: 'get_next_line', validated: true },
    ],
    achievements: [],
  },
  {
    login: 'test-rjones',
    email: 'rjones@student.42.fr',
    phone: null,
    imageUrl: null,
    location: null,
    wallet: 0,
    level: 3.1,
    status: 'blackholed',
    skills: [],
    projects: [{ id: 1, name: 'libft', validated: false }],
    achievements: [],
  },
];

const MOCK_LATENCY_MS = 600;
const usersByLogin = new Map(MOCK_USERS.map((user) => [user.login, user]));

// Mirrors the real fetchUser's behavior/timing without a network call.
// The login "offline" simulates a network failure.
export async function mockFetchUser(login: string): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (login === 'offline') throw new ApiError('network');

  const user = usersByLogin.get(login);
  if (!user) throw new ApiError('not_found');
  return user;
}
