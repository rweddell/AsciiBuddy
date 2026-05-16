import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Weather } from '../world/weather';
import type { WorldEvent } from '../world/events';

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';

const TICKS_PER_DAY = 120;

function computeTimeOfDay(tick: number): TimeOfDay {
  const phase = tick % TICKS_PER_DAY;
  const quarter = TICKS_PER_DAY / 4;
  if (phase < quarter) return 'dawn';
  if (phase < quarter * 2) return 'day';
  if (phase < quarter * 3) return 'dusk';
  return 'night';
}

interface WorldState {
  tick: number;          // slow logical clock — drives stat decay & day cycle
  frame: number;         // fast animation clock — drives motion & weather
  weather: Weather;
  timeOfDay: TimeOfDay;
  activeEvents: WorldEvent[];

  advance: () => void;
  setFrame: (frame: number) => void;
}

const WEATHERS: Weather[] = ['clear', 'clear', 'clear', 'rain', 'snow', 'wind'];

export const useWorldStore = create<WorldState>()(
  persist(
    (set, get) => ({
      tick: 0,
      frame: 0,
      weather: 'clear',
      timeOfDay: 'day',
      activeEvents: [],

      advance: () => {
        const s = get();
        const newTick = s.tick + 1;
        const tod = computeTimeOfDay(newTick);

        // Weather change ~1.5% per tick
        let weather = s.weather;
        if (Math.random() < 0.015) {
          weather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
        }

        // Roll for an event (~3% per tick)
        const events: WorldEvent[] = [];
        if (Math.random() < 0.03) {
          if (tod === 'night') events.push('shootingStar');
          else if (Math.random() < 0.6) events.push('butterfly');
          else events.push('bird');
        }

        set({
          tick: newTick,
          timeOfDay: tod,
          weather,
          activeEvents: events,
        });
      },

      setFrame: (frame) => set({ frame }),
    }),
    {
      name: 'world-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // frame & events are transient — only the logical clock persists
      partialize: (state) => ({
        tick: state.tick,
        weather: state.weather,
      }),
    },
  ),
);
