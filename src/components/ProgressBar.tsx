import { StyleSheet, View } from 'react-native';
import { colors } from '@/theme';

export function ProgressBar({ progress }: { progress: number }) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
      style={styles.track}
    >
      <View style={[styles.fill, { width: `${progress * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.border },
  fill: { height: '100%', backgroundColor: colors.accent },
});
