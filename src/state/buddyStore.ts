import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Animation } from '../character/frames';
import { reactionLine, ambientLine } from '../character/dialogue';
import type { Weather } from '../world/weather';
import type { TimeOfDay } from '../state/worldStore';
import type { WorldEvent } from '../world/events';

// --- Tuning -----------------------------------------------------------------
// Per-tick stat rates.
const HUNGER_RATE = 0.6;       // hunger always creeps up
const ENERGY_DRAIN = 0.4;      // REST lost per tick while awake
const REST_RECOVERY = 2.0;     // REST gained per tick while asleep

// Sleep falls back asleep below this REST level, wakes at a full 100.
const SLEEP_THRESHOLD = 15;

// Mood responds to how well FOOD and REST needs are being met.
const NEED_LOW = 40;           // FOOD or REST below this counts as a low need
const MOOD_RECOVERY = 0.5;     // mood gained per tick when needs are met
const MOOD_DECAY_BASE = 0.15;  // mood lost per tick when a need is low
const MOOD_DECAY_LOW = 0.4;    // extra mood lost per low need

const PET_MOOD_BOOST = 5;

// How long a spoken line stays on screen, and the per-tick chance the
// buddy strikes up some ambient small talk when it has nothing to say.
const SPEECH_DURATION = 4;
const AMBIENT_SPEECH_CHANCE = 0.12;
// ----------------------------------------------------------------------------

export interface WorldSnapshot {
  weather: Weather;
  timeOfDay: TimeOfDay;
  events: WorldEvent[];
}

interface BuddyState {
  name: string | null;
  hunger: number;
  mood: number;
  energy: number;
  age: number;
  isAsleep: boolean;
  currentAnimation: Animation;
  reactionUntilTick: number;
  speech: string | null;
  speechUntilTick: number;

  setName: (name: string) => void;
  feed: (foodValue: number) => void;
  pet: () => void;
  tick: (world: WorldSnapshot) => void;
  reset: () => void;
}

const initial = {
  name: null as string | null,
  hunger: 30,
  mood: 70,
  energy: 80,
  age: 0,
  isAsleep: false,
  currentAnimation: 'idle' as Animation,
  reactionUntilTick: 0,
  speech: null as string | null,
  speechUntilTick: 0,
};

export const useBuddyStore = create<BuddyState>()(
  persist(
    (set, get) => ({
      ...initial,

      setName: (name) => set({ name }),

      feed: (foodValue) => {
        const s = get();
        const fedHunger = Math.max(0, s.hunger - foodValue);
        // Feeding only ever restores FOOD — never MOOD or REST.
        if (s.isAsleep) {
          // Accept the food quietly; don't wake the buddy.
          set({ hunger: fedHunger });
          return;
        }
        set({
          hunger: fedHunger,
          currentAnimation: 'eat',
          reactionUntilTick: s.age + 2,
          speech: reactionLine('feed'),
          speechUntilTick: s.age + SPEECH_DURATION,
        });
      },

      pet: () => {
        const s = get();
        // A sleeping buddy is left undisturbed.
        if (s.isAsleep) return;
        set({
          mood: Math.min(100, s.mood + PET_MOOD_BOOST),
          currentAnimation: 'happy',
          reactionUntilTick: s.age + 2,
          speech: reactionLine('pet'),
          speechUntilTick: s.age + SPEECH_DURATION,
        });
      },

      tick: (world) => {
        const s = get();
        const newAge = s.age + 1;

        // Hunger always creeps up.
        const newHunger = Math.min(100, s.hunger + HUNGER_RATE);

        // REST: recovered by sleeping, drained while awake. Sleep is sticky —
        // once asleep the buddy rests until REST is completely full.
        let isAsleep = s.isAsleep;
        let newEnergy: number;
        if (isAsleep) {
          newEnergy = Math.min(100, s.energy + REST_RECOVERY);
          if (newEnergy >= 100) isAsleep = false; // fully rested — wake up
        } else {
          newEnergy = Math.max(0, s.energy - ENERGY_DRAIN);
          if (newEnergy < SLEEP_THRESHOLD) isAsleep = true; // exhausted — sleep
        }

        // MOOD: recovers while the buddy's needs are met — neither hungry
        // nor exhausted — and deteriorates while a need is low. A sleeping
        // buddy is actively resting, so it never counts as exhausted.
        const hungry = 100 - newHunger < NEED_LOW;
        const exhausted = !isAsleep && newEnergy < NEED_LOW;
        let moodDelta: number;
        if (!hungry && !exhausted) {
          moodDelta = MOOD_RECOVERY;
        } else {
          moodDelta = -MOOD_DECAY_BASE;
          if (hungry) moodDelta -= MOOD_DECAY_LOW;
          if (exhausted) moodDelta -= MOOD_DECAY_LOW;
        }
        const newMood = Math.max(0, Math.min(100, s.mood + moodDelta));

        // Animation: sleep overrides everything; otherwise show the active
        // reaction, then fall back to a mood-driven idle state.
        let anim: Animation;
        if (isAsleep) {
          anim = 'sleep';
        } else if (newAge < s.reactionUntilTick) {
          anim = s.currentAnimation;
        } else if (newHunger > 80 || newMood < 30) {
          anim = 'sad';
        } else if (Math.random() < 0.12) {
          anim = 'blink';
        } else {
          anim = 'idle';
        }

        // Speech: clear an expired line, then maybe say something new.
        // A sleeping buddy stays quiet.
        let speech = s.speech;
        let speechUntilTick = s.speechUntilTick;
        if (speech !== null && newAge >= speechUntilTick) {
          speech = null;
        }
        if (!isAsleep && speech === null && Math.random() < AMBIENT_SPEECH_CHANCE) {
          speech = ambientLine({
            hunger: newHunger,
            mood: newMood,
            energy: newEnergy,
            weather: world.weather,
            timeOfDay: world.timeOfDay,
            events: world.events,
          });
          speechUntilTick = newAge + SPEECH_DURATION;
        }

        set({
          age: newAge,
          hunger: newHunger,
          energy: newEnergy,
          mood: newMood,
          isAsleep,
          currentAnimation: anim,
          speech,
          speechUntilTick,
        });
      },

      reset: () => set(initial),
    }),
    {
      name: 'buddy-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Don't persist transient animation or speech state
      partialize: (state) => ({
        name: state.name,
        hunger: state.hunger,
        mood: state.mood,
        energy: state.energy,
        age: state.age,
        isAsleep: state.isAsleep,
      }),
    },
  ),
);
