// Deterministic payloads shaped like the 42 API responses that src/api/users.ts
// parses. Sizes follow real profiles: a first-year student has a few dozen
// project entries, a veteran or alumnus has several hundred.

const SKILL_NAMES = [
  'Rigor',
  'Algorithms & AI',
  'Unix',
  'Imperative programming',
  'Network & system administration',
  'Graphics',
  'Web',
  'Object-oriented programming',
  'Group & interpersonal',
  'Adaptation & creativity',
  'Security',
  'DB & Data',
  'Functional programming',
  'Technology integration',
  'Parallel computing',
];

interface RawUserSize {
  projects: number;
  achievements: number;
  skills: number;
  cursus: number;
}

export const SMALL_USER: RawUserSize = { projects: 20, achievements: 10, skills: 6, cursus: 1 };
export const LARGE_USER: RawUserSize = { projects: 400, achievements: 120, skills: 15, cursus: 4 };

export function rawUser(login: string, size: RawUserSize) {
  const cursus_users = Array.from({ length: size.cursus }, (_, c) => ({
    level: 3 + c * 2.37,
    // Only the last cursus is the main one, so the lookup scans the list.
    blackholed_at: c === size.cursus - 1 ? '2099-01-01T00:00:00.000Z' : null,
    skills: SKILL_NAMES.slice(0, size.skills).map((name, i) => ({
      name,
      level: ((i * 7 + c * 3) % 200) / 10,
    })),
    cursus: { kind: c === size.cursus - 1 ? 'main' : 'piscine' },
  }));

  const projects_users = Array.from({ length: size.projects }, (_, i) => ({
    status: i % 4 === 3 ? 'in_progress' : 'finished',
    'validated?': i % 5 === 0 ? false : i % 11 === 0 ? null : true,
    project: { id: 1000 + i, name: `project-${i}` },
  }));

  const achievements = Array.from({ length: size.achievements }, (_, i) => ({
    id: 200 + i,
    name: `Achievement ${i}`,
    description: `Completed the requirements of achievement number ${i}.`,
    visible: i % 7 !== 0,
  }));

  return {
    login,
    email: `${login}@student.42.fr`,
    phone: 'hidden',
    image: {
      link: `https://cdn.intra.42.fr/users/${login}.jpg`,
      versions: { medium: `https://cdn.intra.42.fr/users/medium_${login}.jpg` },
    },
    location: 'c1r2s3',
    wallet: 120,
    'alumni?': false,
    cursus_users,
    projects_users,
    achievements,
  };
}

export function rawSuggestions(prefix: string, count: number) {
  return Array.from({ length: count }, (_, i) => ({
    login: `${prefix}${String.fromCharCode(97 + i)}`,
    displayname: `Student ${prefix.toUpperCase()} ${i}`,
    image:
      i % 3 === 0
        ? null
        : {
            link: `https://cdn.intra.42.fr/users/${prefix}${i}.jpg`,
            versions: { medium: `https://cdn.intra.42.fr/users/medium_${prefix}${i}.jpg` },
          },
  }));
}

const TOKEN_BODY = JSON.stringify({ access_token: 'bench-token', expires_in: 7200 });

// Replaces global fetch with an in-memory responder: the OAuth endpoint gets a
// long-lived token, every other URL gets the JSON body that `route` returns.
// Responses are serialized once so each call pays only for parsing, like a
// real response body.
export function stubFetch(route: (url: string) => string) {
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input);
    const body = url.endsWith('/oauth/token') ? TOKEN_BODY : route(url);
    return { ok: true, status: 200, json: async () => JSON.parse(body) };
  }) as typeof fetch;
}
