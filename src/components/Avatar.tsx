import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

const SIZE = 56;

interface AvatarProps {
  login: string;
  imageUrl: string | null;
}

export function Avatar({ login, imageUrl }: AvatarProps) {
  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        accessibilityLabel={`${login} profile picture`}
        style={styles.avatar}
      />
    );
  }

  return (
    <View style={[styles.avatar, styles.fallback]}>
      <Text style={styles.initials}>{login.slice(0, 2).toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { width: SIZE, height: SIZE, borderRadius: SIZE / 2 },
  fallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.border },
  initials: { fontSize: 16, fontWeight: '700', color: colors.textMuted },
});
