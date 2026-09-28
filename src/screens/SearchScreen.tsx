import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { errorMessage } from '@/api/errors';
import { fetchUser, searchUsers } from '@/api/users';
import { Avatar } from '@/components/Avatar';
import { ErrorBanner } from '@/components/ErrorBanner';
import { Screen } from '@/components/Screen';
import type { ScreenProps } from '@/navigation';
import { colors, radius, spacing, typography } from '@/theme';
import type { UserSuggestion } from '@/types';

const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 250;
const LOGO = require('../../assets/logo-mark.png');

export function SearchScreen({ navigation }: ScreenProps<'Search'>) {
  const [login, setLogin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<UserSuggestion[]>([]);
  // React Navigation keeps this screen mounted when navigating forward, so without
  // this the debounced effect below would still fire a search for the login we just
  // selected once we've already left the screen. Reading a ref (not a dependency)
  // lets us skip that without re-triggering the effect on every selection.
  const lastSelectedLogin = useRef<string | null>(null);

  const query = login.trim().toLowerCase();
  const canSearch = query.length > 0 && !isLoading;

  // Debounces the query and cancels a stale in-flight request whenever a newer
  // one supersedes it — the effect cleanup covers both cases (retyping before the
  // timer fires, and retyping while a request is already in flight).
  useEffect(() => {
    if (query.length < MIN_QUERY_LENGTH || query === lastSelectedLogin.current) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchUsers(query, controller.signal)
        .then(setSuggestions)
        .catch((e) => {
          if (!(e instanceof DOMException && e.name === 'AbortError')) setSuggestions([]);
        });
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const goToProfile = async (targetLogin: string) => {
    if (!targetLogin || isLoading) return;

    lastSelectedLogin.current = targetLogin;
    setLogin(targetLogin);
    setSuggestions([]);
    setIsLoading(true);
    setError(null);

    try {
      navigation.navigate('Profile', { user: await fetchUser(targetLogin) });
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

  const showSuggestions = query.length >= MIN_QUERY_LENGTH && suggestions.length > 0 && !isLoading;

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Image source={LOGO} resizeMode="contain" style={styles.logo} />
          <Text style={typography.title}>Swifty Companion</Text>
        </View>
        <Text style={typography.muted}>Find a 42 student by login</Text>
      </View>

      <View style={styles.form}>
        <Text style={typography.label}>42 login</Text>

        <View style={styles.inputWrapper}>
          <TextInput
            value={login}
            onChangeText={onChangeLogin}
            onSubmitEditing={() => goToProfile(query)}
            editable={!isLoading}
            placeholder="login"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="42 login"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={styles.input}
          />

          {showSuggestions && (
            <>
              {/* Catches taps anywhere else on the form (including the button) to dismiss the list. */}
              <Pressable
                style={styles.backdrop}
                onPress={() => setSuggestions([])}
                accessibilityElementsHidden
              />
              <View style={styles.suggestions}>
                {suggestions.map((suggestion, index) => (
                  <Pressable
                    key={suggestion.login}
                    onPress={() => goToProfile(suggestion.login)}
                    style={({ pressed }) => [
                      styles.suggestionRow,
                      index !== suggestions.length - 1 && styles.suggestionRowDivider,
                      pressed && styles.dimmed,
                    ]}
                  >
                    <Avatar login={suggestion.login} imageUrl={suggestion.imageUrl} size={32} />
                    <View style={styles.suggestionText}>
                      <Text style={typography.value}>{suggestion.login}</Text>
                      <Text style={typography.muted}>{suggestion.displayName}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </>
          )}
        </View>

        <Pressable
          onPress={() => goToProfile(query)}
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
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logo: { width: 32, height: 28 },
  form: { gap: spacing.md, marginTop: spacing.xl },
  inputWrapper: { position: 'relative', zIndex: 1 },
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
  // A generous fixed height covers the rest of the form (button, error banner)
  // without needing to measure it, so any tap outside the input/list dismisses it.
  backdrop: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    height: 600,
  },
  suggestions: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: spacing.xs,
    zIndex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
  },
  suggestionRowDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  suggestionText: { flexShrink: 1 },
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
