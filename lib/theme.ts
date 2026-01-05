export const theme = {
  colors: {
    bg: '#07040C',
    surface: '#0E0816',
    surface2: '#140B22',
    border: 'rgba(255,255,255,0.10)',
    text: '#F5F2FF',
    muted: 'rgba(245,242,255,0.72)',
    dim: 'rgba(245,242,255,0.55)',
    neonPink: '#FF4FD8',
    neonPurple: '#B64CFF',
    neonBlue: '#4DE1FF',
    good: '#6EF2A3',
    warn: '#FFCC66',
    bad: '#FF6B6B',
  },
  radius: {
    card: 18,
    pill: 999,
    sheet: 24,
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
  },
  shadow: {
    glow: {
      shadowColor: '#B64CFF',
      shadowOpacity: 0.25,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
  },
} as const;

