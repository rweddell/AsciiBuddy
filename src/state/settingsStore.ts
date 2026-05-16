import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  // When on, the buddy glances at scenery and passing events.
  lookAround: boolean;
  toggleLookAround: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      lookAround: true,
      toggleLookAround: () => set((s) => ({ lookAround: !s.lookAround })),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
