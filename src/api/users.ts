import type { AccountStatus, Achievement, Project, Skill, User, UserSuggestion } from '@/types';
import { apiFetch } from './apiFetch';

const SUGGESTIONS_PAGE_SIZE = 8;

interface RawUserSuggestion {
  login: string;
  displayname: string;
  image: { link: string; versions: { medium: string } } | null;
}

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

interface RawAchievement {
  id: number;
  name: string;
  description: string;
  visible: boolean;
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
  achievements: RawAchievement[];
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

function mapAchievements(raw: RawAchievement[]): Achievement[] {
  return raw
    .filter((a) => a.visible)
    .map((a) => ({ id: a.id, name: a.name, description: a.description }));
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
    achievements: mapAchievements(raw.achievements),
  };
}

export async function fetchUser(login: string): Promise<User> {
  return mapUser(await apiFetch<RawUser>(`/users/${encodeURIComponent(login)}`));
}

// An exclusive upper bound for a lexicographic prefix range: bumping the last
// character's code always sorts after every real login continuing that prefix
// (logins only use a-z/0-9/-, all below the bumped code point, even for "...z").
function prefixUpperBound(prefix: string): string {
  const lastCode = prefix.charCodeAt(prefix.length - 1);
  return prefix.slice(0, -1) + String.fromCharCode(lastCode + 1);
}

function mapUserSuggestion(raw: RawUserSuggestion): UserSuggestion {
  return {
    login: raw.login,
    displayName: raw.displayname,
    imageUrl: raw.image?.versions.medium ?? raw.image?.link ?? null,
  };
}

export async function searchUsers(prefix: string, signal?: AbortSignal): Promise<UserSuggestion[]> {
  const from = encodeURIComponent(prefix);
  const to = encodeURIComponent(prefixUpperBound(prefix));
  const path = `/users?range[login]=${from},${to}&sort=login&page[size]=${SUGGESTIONS_PAGE_SIZE}`;
  const raw = await apiFetch<RawUserSuggestion[]>(path, signal);
  return raw.map(mapUserSuggestion);
}
