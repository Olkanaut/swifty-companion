import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, typography } from '@/theme';

export function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={typography.heading}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
});
