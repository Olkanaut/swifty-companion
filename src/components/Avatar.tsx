import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

const DEFAULT_SIZE = 56;

interface AvatarProps {
  login: string;
  imageUrl: string | null;
  size?: number;
}

export function Avatar({ login, imageUrl, size = DEFAULT_SIZE }: AvatarProps) {
  const dimensions = { width: size, height: size, borderRadius: size / 2 };

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        accessibilityLabel={`${login} profile picture`}
        style={dimensions}
      />
    );
  }

  return (
    <View style={[styles.fallback, dimensions]}>
      <Text style={[styles.initials, { fontSize: size * 0.3 }]}>
        {login.slice(0, 2).toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.border },
  initials: { fontWeight: '700', color: colors.textMuted },
});
