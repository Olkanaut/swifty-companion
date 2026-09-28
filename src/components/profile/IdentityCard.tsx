import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { spacing, typography } from '@/theme';
import type { User } from '@/types';

export function IdentityCard({ user }: { user: User }) {
  return (
    <Card style={styles.card}>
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
  details: { flex: 1 },
});
