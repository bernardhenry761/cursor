import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

import type { CityRow, UUID } from '@/types/domain';

const KEYS = {
  selectedCity: 'nightclub_live:selected_city_v1',
  deviceId: 'nightclub_live:device_id_v1',
  lastPostPrefix: 'nightclub_live:last_post_at_v1:', // + venueId
} as const;

export async function getSelectedCity(): Promise<CityRow | null> {
  const raw = await AsyncStorage.getItem(KEYS.selectedCity);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CityRow;
  } catch {
    return null;
  }
}

export async function setSelectedCity(city: CityRow | null): Promise<void> {
  if (!city) {
    await AsyncStorage.removeItem(KEYS.selectedCity);
    return;
  }
  await AsyncStorage.setItem(KEYS.selectedCity, JSON.stringify(city));
}

export async function getOrCreateDeviceId(): Promise<string> {
  const existing = await AsyncStorage.getItem(KEYS.deviceId);
  if (existing) return existing;

  const id =
    typeof Crypto.randomUUID === 'function'
      ? Crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  await AsyncStorage.setItem(KEYS.deviceId, id);
  return id;
}

export async function getLastPostAtMs(venueId: UUID): Promise<number | null> {
  const raw = await AsyncStorage.getItem(`${KEYS.lastPostPrefix}${venueId}`);
  if (!raw) return null;
  const ms = Number(raw);
  return Number.isFinite(ms) ? ms : null;
}

export async function setLastPostAtNow(venueId: UUID): Promise<void> {
  await AsyncStorage.setItem(`${KEYS.lastPostPrefix}${venueId}`, String(Date.now()));
}

