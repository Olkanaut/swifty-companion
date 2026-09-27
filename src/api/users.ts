import type { AccountStatus, Project, Skill, User } from '@/types';
import { apiFetch } from './apiFetch';

interface RawCursusUser {
  level: number;
  blackholed_at: string | null;
  skills: Skill[];
  cursus: { kind: string };
}

interface RawProjectUser {
  status: string;
  'validated?': boolean | null;
  project: { id: number; name: string };
}

interface RawUser {
  login: string;
  email: string;
  phone: string | null;
  image: { link: string; versions: { medium: string } } | null;
  location: string | null;
  wallet: number;
  'alumni?': boolean;
  cursus_users: RawCursusUser[];
  projects_users: RawProjectUser[];
}

function accountStatus(raw: RawUser, mainCursus?: RawCursusUser): AccountStatus {
  if (raw['alumni?']) return 'alumni';
  if (mainCursus?.blackholed_at && new Date(mainCursus.blackholed_at).getTime() <= Date.now()) {
    return 'blackholed';
  }
  return 'active';
}

// "Completed" excludes in-progress/parent entries; a finished-but-unvalidated project is a failed one.
function mapProjects(raw: RawProjectUser[]): Project[] {
  return raw
    .filter((p) => p.status === 'finished')
    .map((p) => ({ id: p.project.id, name: p.project.name, validated: p['validated?'] === true }));
}

function mapUser(raw: RawUser): User {
  const mainCursus = raw.cursus_users.find((c) => c.cursus.kind === 'main');

  return {
    login: raw.login,
    email: raw.email,
    phone: raw.phone && raw.phone !== 'hidden' ? raw.phone : null,
    imageUrl: raw.image?.versions.medium ?? raw.image?.link ?? null,
    location: raw.location,
    wallet: raw.wallet,
    level: mainCursus?.level ?? 0,
    status: accountStatus(raw, mainCursus),
    skills: mainCursus?.skills ?? [],
    projects: mapProjects(raw.projects_users),
  };
}

export async function fetchUser(login: string): Promise<User> {
  return mapUser(await apiFetch<RawUser>(`/users/${encodeURIComponent(login)}`));
}
