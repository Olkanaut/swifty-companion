import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, layout, spacing } from '@/theme';

interface ScreenProps {
  // Omit 'top' on screens with a visible native header — it already covers that inset,
  // so reserving it again here would double the gap under the header.
  edges?: Edge[];
}

// Content stretches on small screens; past maxContentWidth it stays centered and margins grow.
export function Screen({ children, edges }: PropsWithChildren<ScreenProps>) {
  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.content}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: layout.maxContentWidth + layout.padding * 2,
    alignSelf: 'center',
    padding: layout.padding,
    gap: spacing.lg,
  },
});
