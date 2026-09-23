import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { levelProgress } from '@/lib/progress';
import { spacing, typography } from '@/theme';

export function LevelCard({ level }: { level: number }) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={typography.label}>Level</Text>
        <Text style={typography.value}>{level.toFixed(2)}</Text>
      </View>
      <ProgressBar progress={levelProgress(level)} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
});
