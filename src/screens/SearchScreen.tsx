import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { errorMessage } from '@/api/errors';
import { fetchUser } from '@/api/users';
import { ErrorBanner } from '@/components/ErrorBanner';
import { Screen } from '@/components/Screen';
import type { ScreenProps } from '@/navigation';
import { colors, radius, spacing, typography } from '@/theme';

export function SearchScreen({ navigation }: ScreenProps<'Search'>) {
  const [login, setLogin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = login.trim().toLowerCase();
  const canSearch = query.length > 0 && !isLoading;

  const search = async () => {
    if (!canSearch) return;

    setIsLoading(true);
    setError(null);

    try {
      navigation.navigate('Profile', { user: await fetchUser(query) });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setIsLoading(false);
    }
  };

  const onChangeLogin = (text: string) => {
    setLogin(text);
    setError(null);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={typography.title}>Swifty Companion</Text>
        <Text style={typography.muted}>Find a 42 student by login</Text>
      </View>

      <View style={styles.form}>
        <Text style={typography.label}>42 login</Text>
        <TextInput
          value={login}
          onChangeText={onChangeLogin}
          onSubmitEditing={search}
          editable={!isLoading}
          placeholder="login"
          placeholderTextColor={colors.textMuted}
          accessibilityLabel="42 login"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          style={styles.input}
        />
        <Pressable
          onPress={search}
          disabled={!canSearch}
          accessibilityRole="button"
          accessibilityState={{ busy: isLoading }}
          style={({ pressed }) => [styles.button, (!canSearch || pressed) && styles.dimmed]}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.onAccent} />
          ) : (
            <Text style={styles.buttonText}>Search</Text>
          )}
        </Pressable>
        {error ? <ErrorBanner message={error} /> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs },
  form: { gap: spacing.md, marginTop: spacing.xl },
  input: {
    height: 48,
    paddingHorizontal: spacing.lg,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  button: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.md,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: colors.onAccent },
  dimmed: { opacity: 0.6 },
});
