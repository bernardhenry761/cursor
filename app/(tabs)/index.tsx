import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { theme } from '@/lib/theme';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cityLabel}>Selected city</Text>
          <Text style={styles.cityName}>Pick a city</Text>
        </View>
        <View style={styles.livePill}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <Pressable style={styles.primaryButton} onPress={() => router.push('/modal')}>
        <Text style={styles.primaryButtonText}>Preview post sheet (placeholder)</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Venues</Text>
        <Text style={styles.cardBody}>
          This is the Nightclub Live shell. Next builds will show venues for your selected city, with freshness and live updates.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  cityLabel: {
    color: theme.colors.dim,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  cityName: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  livePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
    backgroundColor: 'rgba(182,76,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(182,76,255,0.45)',
    ...theme.shadow.glow,
  },
  liveText: {
    color: theme.colors.neonPink,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  primaryButton: {
    borderRadius: theme.radius.card,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,79,216,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,79,216,0.35)',
  },
  primaryButtonText: {
    color: theme.colors.text,
    fontWeight: '700',
  },
  card: {
    borderRadius: theme.radius.card,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  cardBody: {
    color: theme.colors.muted,
    lineHeight: 20,
  },
});
