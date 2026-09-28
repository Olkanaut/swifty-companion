import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { spacing, typography } from '@/theme';
import type { Achievement } from '@/types';

export function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
  return (
    <View style={styles.list}>
      {achievements.length ? (
        achievements.map((achievement) => (
          <Card key={achievement.id} style={styles.card}>
            <Text style={typography.value}>{achievement.name}</Text>
            <Text style={typography.muted}>{achievement.description}</Text>
          </Card>
        ))
      ) : (
        <Text style={typography.muted}>No achievements yet</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  card: { gap: spacing.xs },
});
