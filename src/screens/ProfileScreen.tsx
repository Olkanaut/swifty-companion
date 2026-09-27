import { DetailsGrid } from '@/components/profile/DetailsGrid';
import { IdentityCard } from '@/components/profile/IdentityCard';
import { LevelCard } from '@/components/profile/LevelCard';
import { ProjectsSection } from '@/components/profile/ProjectsSection';
import { SkillsSection } from '@/components/profile/SkillsSection';
import { Screen } from '@/components/Screen';
import type { ScreenProps } from '@/navigation';

export function ProfileScreen({ route }: ScreenProps<'Profile'>) {
  const { user } = route.params;

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <IdentityCard user={user} />
      <LevelCard level={user.level} />
      <DetailsGrid user={user} />
      <SkillsSection skills={user.skills} />
      <ProjectsSection projects={user.projects} />
    </Screen>
  );
}
