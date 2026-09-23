import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from '@/components/ProgressBar';
import { Section } from '@/components/Section';
import { skillProgress } from '@/lib/progress';
import { spacing, typography } from '@/theme';
import type { Skill } from '@/types';

function SkillRow({ skill }: { skill: Skill }) {
  const progress = skillProgress(skill.level);

  return (
    <View style={styles.row}>
      <View style={styles.header}>
        <Text style={[typography.value, styles.name]}>{skill.name}</Text>
        <Text style={typography.muted}>
          {skill.level.toFixed(2)} · {Math.round(progress * 100)}%
        </Text>
      </View>
      <ProgressBar progress={progress} />
    </View>
  );
}

export function SkillsSection({ skills }: { skills: Skill[] }) {
  return (
    <Section title="Skills">
      {skills.length ? (
        skills.map((skill) => <SkillRow key={skill.name} skill={skill} />)
      ) : (
        <Text style={typography.muted}>No skills yet</Text>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.xs },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  name: { flexShrink: 1 },
});
