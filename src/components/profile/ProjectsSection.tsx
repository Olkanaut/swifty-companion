import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { Section } from '@/components/Section';
import { colors, radius, spacing, typography } from '@/theme';
import type { Project } from '@/types';

function ProjectRow({ project }: { project: Project }) {
  const { validated } = project;

  return (
    <Card style={styles.row}>
      <Text style={[typography.value, styles.name]}>{project.name}</Text>
      <View style={[styles.badge, validated ? styles.validated : styles.failed]}>
        <Text style={[styles.badgeText, { color: validated ? colors.success : colors.danger }]}>
          {validated ? 'Validated' : 'Failed'}
        </Text>
      </View>
    </Card>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section title="Projects">
      {projects.length ? (
        projects.map((project) => <ProjectRow key={project.id} project={project} />)
      ) : (
        <Text style={typography.muted}>No completed projects yet</Text>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  name: { flexShrink: 1 },
  badge: { borderRadius: radius.pill, paddingVertical: 3, paddingHorizontal: spacing.md },
  validated: { backgroundColor: colors.successBg },
  failed: { backgroundColor: colors.dangerBg },
  badgeText: { fontSize: 11, fontWeight: '600' },
});
