import type { Theme } from '@react-navigation/native';

import { theme } from '@/lib/theme';

export const navigationTheme: Theme = {
  dark: true,
  colors: {
    primary: theme.colors.neonPurple,
    background: theme.colors.bg,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.neonPink,
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' },
    medium: { fontFamily: 'System', fontWeight: '500' },
    bold: { fontFamily: 'System', fontWeight: '700' },
    heavy: { fontFamily: 'System', fontWeight: '800' },
  },
};

