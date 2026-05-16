import type { AsciiLayer } from '../utils/compose';

export type WorldEvent = 'shootingStar' | 'bird' | 'butterfly';

export function eventSprite(event: WorldEvent): AsciiLayer {
  switch (event) {
    case 'shootingStar': return ['-*'];
    case 'bird':         return ['~v~'];
    case 'butterfly':    return ['Y'];
  }
}

export function eventPosition(
  event: WorldEvent,
  width: number,
  height: number,
  frame: number,
): { x: number; y: number } {
  switch (event) {
    case 'shootingStar': {
      const x = (frame * 2) % (width + 4) - 2;
      return { x, y: 1 };
    }
    case 'bird': {
      const x = frame % (width + 6) - 3;
      const y = 2 + (Math.floor(frame / 3) % 2);
      return { x, y };
    }
    case 'butterfly': {
      const x = Math.floor(frame / 2) % (width + 2) - 1;
      const y = 4 + (frame % 3 === 0 ? 1 : 0);
      return { x, y };
    }
  }
}
