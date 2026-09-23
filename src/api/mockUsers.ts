import type { User } from '@/types';

export const MOCK_USERS: User[] = [
  {
    login: 'jdoe',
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
  },
  {
    login: 'asmith',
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
  },
  {
    login: 'rjones',
    email: 'rjones@student.42.fr',
    phone: null,
    imageUrl: null,
    location: null,
    wallet: 0,
    level: 3.1,
    status: 'blackholed',
    skills: [],
    projects: [{ id: 1, name: 'libft', validated: false }],
  },
];
