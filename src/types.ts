export type AccountStatus = 'active' | 'alumni' | 'blackholed';

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  id: number;
  name: string;
  validated: boolean;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
}

export interface UserSuggestion {
  login: string;
  displayName: string;
  imageUrl: string | null;
}

export interface User {
  login: string;
  email: string;
  phone: string | null;
  imageUrl: string | null;
  location: string | null;
  wallet: number;
  level: number;
  status: AccountStatus;
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
}
