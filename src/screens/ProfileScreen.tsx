import { useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { AchievementsSection } from '@/components/profile/AchievementsSection';
import { DetailsGrid } from '@/components/profile/DetailsGrid';
import { IdentityCard } from '@/components/profile/IdentityCard';
import { LevelCard } from '@/components/profile/LevelCard';
import { ProfileTabs, type Tab } from '@/components/profile/ProfileTabs';
import { ProjectsSection } from '@/components/profile/ProjectsSection';
import { SkillsSection } from '@/components/profile/SkillsSection';
import { Screen } from '@/components/Screen';
import type { ScreenProps } from '@/navigation';
import type { AccountStatus } from '@/types';

const TABS: Tab[] = [
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'achievements', label: 'Achievements' },
];

const BLACKHOLED_GRADIENT = require('../../assets/blackholed-gradient.png');
const ALUMNI_GRADIENT = require('../../assets/alumni-gradient.png');

const STATUS_GRADIENT: Partial<Record<AccountStatus, ImageSourcePropType>> = {
  blackholed: BLACKHOLED_GRADIENT,
  alumni: ALUMNI_GRADIENT,
};

export function ProfileScreen({ route }: ScreenProps<'Profile'>) {
  const { user } = route.params;
  const [activeTab, setActiveTab] = useState<string>(TABS[0].key);

  return (
    <Screen edges={['bottom', 'left', 'right']} backgroundImage={STATUS_GRADIENT[user.status]}>
      <IdentityCard user={user} />
      <LevelCard level={user.level} />
      <DetailsGrid user={user} />
      <ProfileTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />
      {activeTab === 'skills' && <SkillsSection skills={user.skills} />}
      {activeTab === 'projects' && <ProjectsSection projects={user.projects} />}
      {activeTab === 'achievements' && <AchievementsSection achievements={user.achievements} />}
    </Screen>
  );
}
