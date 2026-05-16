import type { Animation, Gaze } from './frames';
import { eventPosition, type WorldEvent } from '../world/events';
import { SCENE_WIDTH, SCENE_HEIGHT } from '../world/scene';

export interface GazeInputs {
  lookAround: boolean;
  frame: number;
  events: WorldEvent[];
  expression: Animation;
}

// A slow loop over the things around the buddy: tree (left), rock (right),
// the sky (up), with neutral beats in between.
const WANDER: Gaze[] = ['left', 'center', 'right', 'center', 'up', 'center'];

export function computeGaze(input: GazeInputs): Gaze {
  // Closed eyes can't look anywhere.
  if (input.expression === 'sleep' || input.expression === 'blink') return 'center';
  if (!input.lookAround) return 'center';

  // Track a passing event if there is one.
  if (input.events.length > 0) {
    const event = input.events[0];
    if (event === 'shootingStar') return 'up';
    const pos = eventPosition(event, SCENE_WIDTH, SCENE_HEIGHT, input.frame);
    const center = SCENE_WIDTH / 2;
    if (pos.y <= 2) return 'up';
    if (pos.x < center - 3) return 'left';
    if (pos.x > center + 3) return 'right';
    return 'up';
  }

  // Otherwise glance slowly around the scenery (changes every ~3s).
  return WANDER[Math.floor(input.frame / 12) % WANDER.length];
}
