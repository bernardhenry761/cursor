import { create } from 'zustand';

import type { CityRow } from '@/types/domain';
import { getSelectedCity, setSelectedCity } from '@/lib/storage';

type AppState = {
  selectedCity: CityRow | null;
  hasHydrated: boolean;
  hydrate: () => Promise<void>;
  setCity: (city: CityRow | null) => Promise<void>;
};

export const useAppStore = create<AppState>((set, get) => ({
  selectedCity: null,
  hasHydrated: false,
  hydrate: async () => {
    if (get().hasHydrated) return;
    const city = await getSelectedCity();
    set({ selectedCity: city, hasHydrated: true });
  },
  setCity: async (city) => {
    await setSelectedCity(city);
    set({ selectedCity: city });
  },
}));

