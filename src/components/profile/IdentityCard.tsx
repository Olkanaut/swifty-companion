import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { colors, spacing, typography } from '@/theme';
import type { User } from '@/types';

export function IdentityCard({ user }: { user: User }) {
  const isInactive = user.status !== 'active';

  return (
    <Card style={[styles.card, isInactive && styles.inactive]}>
      <Avatar login={user.login} imageUrl={user.imageUrl} />
      <View style={styles.details}>
        <Text style={typography.heading}>{user.login}</Text>
        <Text style={typography.muted}>{user.email}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  inactive: { backgroundColor: colors.surfaceMuted },
  details: { flex: 1 },
});
