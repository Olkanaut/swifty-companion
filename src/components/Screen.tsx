import type { PropsWithChildren } from 'react';
import { Image, type ImageSourcePropType, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, layout, spacing } from '@/theme';

interface ScreenProps {
  // Omit 'top' on screens with a visible native header — it already covers that inset,
  // so reserving it again here would double the gap under the header.
  edges?: Edge[];
  // Sits behind everything, visible through the gaps around/between cards.
  backgroundImage?: ImageSourcePropType;
}

// Content stretches on small screens; past maxContentWidth it stays centered and margins grow.
export function Screen({ children, edges, backgroundImage }: PropsWithChildren<ScreenProps>) {
  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      {backgroundImage && (
        <Image
          source={backgroundImage}
          resizeMode="stretch"
          style={[StyleSheet.absoluteFill, styles.backgroundImage]}
        />
      )}
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.content}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  // absoluteFill alone sets left/right/top/bottom:0, but an Image still needs an
  // explicit size or it renders at its raw source pixel dimensions instead of filling.
  backgroundImage: { width: '100%', height: '100%' },
  content: {
    width: '100%',
    maxWidth: layout.maxContentWidth + layout.padding * 2,
    alignSelf: 'center',
    padding: layout.padding,
    gap: spacing.lg,
  },
});
