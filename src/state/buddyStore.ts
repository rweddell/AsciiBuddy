import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Animation } from '../character/frames';

interface BuddyState {
  name: string | null;
  hunger: number;
  mood: number;
  energy: number;
  age: number;
  currentAnimation: Animation;
  reactionUntilTick: number;

  setName: (name: string) => void;
  feed: (foodValue: number) => void;
  pet: () => void;
  tick: () => void;
  reset: () => void;
}

const initial = {
  name: null as string | null,
  hunger: 30,
  mood: 70,
  energy: 80,
  age: 0,
  currentAnimation: 'idle' as Animation,
  reactionUntilTick: 0,
};

export const useBuddyStore = create<BuddyState>()(
  persist(
    (set, get) => ({
      ...initial,

      setName: (name) => set({ name }),

      feed: (foodValue) => {
        const s = get();
        set({
          hunger: Math.max(0, s.hunger - foodValue),
          mood: Math.min(100, s.mood + 8),
          energy: Math.min(100, s.energy + 4),
          currentAnimation: 'eat',
          reactionUntilTick: s.age + 2,
        });
      },

      pet: () => {
        const s = get();
        set({
          mood: Math.min(100, s.mood + 5),
          currentAnimation: 'happy',
          reactionUntilTick: s.age + 2,
        });
      },

      tick: () => {
        const s = get();
        const newAge = s.age + 1;

        // Stat decay
        const newHunger = Math.min(100, s.hunger + 0.6);
        const newEnergy = Math.max(0, s.energy - 0.4);
        const moodDecay = newHunger > 70 ? 0.6 : newEnergy < 20 ? 0.4 : 0.15;
        const newMood = Math.max(0, s.mood - moodDecay);

        // Animation decision
        let anim: Animation = s.currentAnimation;
        if (newAge >= s.reactionUntilTick) {
          if (newEnergy < 15) anim = 'sleep';
          else if (newHunger > 80) anim = 'sad';
          else if (newMood < 30) anim = 'sad';
          else if (Math.random() < 0.12) anim = 'blink';
          else anim = 'idle';
        }

        set({
          age: newAge,
          hunger: newHunger,
          energy: newEnergy,
          mood: newMood,
          currentAnimation: anim,
        });
      },

      reset: () => set(initial),
    }),
    {
      name: 'buddy-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Don't persist transient animation state
      partialize: (state) => ({
        name: state.name,
        hunger: state.hunger,
        mood: state.mood,
        energy: state.energy,
        age: state.age,
      }),
    },
  ),
);
