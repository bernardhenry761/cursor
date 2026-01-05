const MINUTE_MS = 60_000;

export function minutesSince(iso: string, now = new Date()): number {
  const then = new Date(iso).getTime();
  const diff = now.getTime() - then;
  if (!Number.isFinite(diff) || diff < 0) return 0;
  return Math.floor(diff / MINUTE_MS);
}

export function relativeUpdatedLabel(iso: string | null, now = new Date()): string {
  if (!iso) return 'No recent updates';
  const mins = minutesSince(iso, now);
  if (mins <= 1) return 'Updated just now';
  if (mins < 60) return `Updated ${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return `Updated ${hrs}h ago`;
}

export function isFresh(iso: string | null, now = new Date(), freshMinutes = 30): boolean {
  if (!iso) return false;
  return minutesSince(iso, now) <= freshMinutes;
}

