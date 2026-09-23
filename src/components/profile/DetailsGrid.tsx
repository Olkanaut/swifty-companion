import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { colors, radius, spacing, typography } from '@/theme';
import type { AccountStatus, User } from '@/types';

const STATUS: Record<AccountStatus, { label: string; color: string }> = {
  active: { label: 'Active', color: colors.success },
  alumni: { label: 'Alumni', color: colors.alumni },
  blackholed: { label: 'Black holed', color: colors.text },
};

interface StatCellProps {
  label: string;
  value: string;
  dotColor?: string;
}

function StatCell({ label, value, dotColor }: StatCellProps) {
  return (
    <Card style={styles.cell}>
      <Text style={typography.label}>{label}</Text>
      <View style={styles.value}>
        {dotColor ? <View style={[styles.dot, { backgroundColor: dotColor }]} /> : null}
        <Text style={typography.value}>{value}</Text>
      </View>
    </Card>
  );
}

export function DetailsGrid({ user }: { user: User }) {
  const status = STATUS[user.status];

  return (
    <View style={styles.grid}>
      <StatCell label="Location" value={user.location ?? 'Unavailable'} />
      <StatCell label="Wallet" value={`${user.wallet} ₳`} />
      <StatCell label="Mobile" value={user.phone ?? 'Hidden'} />
      <StatCell label="Status" value={status.label} dotColor={status.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  cell: { flexBasis: '45%', flexGrow: 1, gap: spacing.xs },
  value: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
});
