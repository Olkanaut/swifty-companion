import { useState } from 'react';
import { Image, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { Card } from '@/components/Card';
import { levelProgress } from '@/lib/progress';
import { colors, spacing, typography } from '@/theme';

// A pre-rendered gradient strip, stretched to the track's measured width and
// clipped by progress — true smooth color, no library, no visible steps.
const GRADIENT = require('../../../assets/level-gradient.png');
const TRACK_HEIGHT = 8;

export function LevelCard({ level }: { level: number }) {
  const [trackWidth, setTrackWidth] = useState(0);
  const progress = levelProgress(level);

  const onTrackLayout = (e: LayoutChangeEvent) => setTrackWidth(e.nativeEvent.layout.width);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={typography.label}>Level</Text>
        <Text style={typography.value}>{level.toFixed(2)}</Text>
      </View>
      <View style={styles.track} onLayout={onTrackLayout}>
        <View style={[styles.fillClip, { width: `${progress * 100}%` }]}>
          {trackWidth > 0 && (
            <Image
              source={GRADIENT}
              resizeMode="stretch"
              style={{ width: trackWidth, height: TRACK_HEIGHT }}
            />
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    overflow: 'hidden',
    backgroundColor: colors.border,
  },
  fillClip: { height: '100%', overflow: 'hidden' },
});
