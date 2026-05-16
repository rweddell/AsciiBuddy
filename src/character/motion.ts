import type { Animation } from './frames';

// Vertical hop — a short crouch-and-rise cycle.
const BOUNCE = [0, -1, -2, -2, -1, 0];
// Horizontal sway — a slow lean left and right.
const SWAY = [0, 0, 1, 1, 1, 0, 0, -1, -1, -1];

export interface Motion {
  dx: number;
  dy: number;
}

export function buddyMotion(frame: number, expression: Animation): Motion {
  // A sleeping or sad buddy stays put.
  if (expression === 'sleep' || expression === 'sad') {
    return { dx: 0, dy: 0 };
  }
  return {
    dx: SWAY[frame % SWAY.length],
    dy: BOUNCE[frame % BOUNCE.length],
  };
}
