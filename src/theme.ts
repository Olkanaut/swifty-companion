import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F7F6F3',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F0EC',
  border: '#E5E3DE',
  text: '#17171A',
  textMuted: '#6B6B70',
  accent: '#0F6E68',
  onAccent: '#FFFFFF',
  success: '#1D8A4E',
  successBg: '#E3F5E9',
  danger: '#C4321A',
  dangerBg: '#FBE7E4',
  dangerBorder: '#F3C2BA',
  alumni: '#4A6FA5',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;

export const radius = { md: 10, pill: 999 } as const;

export const layout = { padding: 20, maxContentWidth: 640 } as const;

export const typography = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  heading: { fontSize: 16, fontWeight: '700', color: colors.text },
  value: { fontSize: 14, fontWeight: '600', color: colors.text },
  muted: { fontSize: 13, color: colors.textMuted },
  label: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
});
