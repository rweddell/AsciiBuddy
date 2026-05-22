import { useEffect } from 'react';
import { useBuddyStore } from './buddyStore';
import { useWorldStore } from './worldStore';

// The animation clock runs fast for smooth motion; the logical tick
// (stat decay, weather, day cycle) fires once every FRAMES_PER_TICK.
const FRAME_INTERVAL_MS = 250;
const FRAMES_PER_TICK = 4;

export function useTickEngine() {
  useEffect(() => {
    let frame = useWorldStore.getState().frame;
    const id = setInterval(() => {
      frame += 1;
      useWorldStore.getState().setFrame(frame);
      if (frame % FRAMES_PER_TICK === 0) {
        useWorldStore.getState().advance();
        const world = useWorldStore.getState();
        useBuddyStore.getState().tick({
          weather: world.weather,
          timeOfDay: world.timeOfDay,
          events: world.activeEvents,
        });
      }
    }, FRAME_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);
}
