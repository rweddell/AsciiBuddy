export type Animation =
  | 'idle'
  | 'blink'
  | 'happy'
  | 'eat'
  | 'sad'
  | 'sleep';

export type Gaze = 'left' | 'center' | 'right' | 'up';

export const BUDDY_WIDTH = 13;
export const BUDDY_HEIGHT = 8;

// Body templates per expression — eyes are stamped in by renderBuddy().
// Every row is exactly BUDDY_WIDTH chars; the eye area (row 1 cols 4/8,
// row 2 cols 3-9) is left blank so gaze can be drawn into it.
const FRAMES: Record<Animation, string[]> = {
  idle: [
    '   _______   ',
    '  /       \\  ',
    ' /         \\ ',
    ' |         | ',
    ' |   \\_/   | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
  blink: [
    '   _______   ',
    '  /       \\  ',
    ' /         \\ ',
    ' |         | ',
    ' |   \\_/   | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
  happy: [
    '   _______   ',
    '  /       \\  ',
    ' /         \\ ',
    ' |         | ',
    ' |  \\___/  | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
  eat: [
    '   _______   ',
    '  /       \\  ',
    ' /         \\ ',
    ' |         | ',
    ' |   \\O/   | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
  sad: [
    '   _______   ',
    '  /       \\  ',
    ' /         \\ ',
    ' |   ___   | ',
    ' |  /   \\  | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
  sleep: [
    '   _______ z ',
    '  /       \\Z ',
    ' /         \\ ',
    ' |         | ',
    ' |    o    | ',
    ' |         | ',
    '  \\_______/  ',
    '   /\\   /\\   ',
  ],
};

const EYE_GLYPH: Record<Animation, string> = {
  idle: 'o',
  blink: '-',
  happy: '^',
  eat: 'o',
  sad: 'o',
  sleep: '-',
};

// Returns [leftEyeCol, rightEyeCol, row] for a gaze direction.
function eyeSpots(gaze: Gaze): [number, number, number] {
  switch (gaze) {
    case 'left':  return [3, 7, 2];
    case 'right': return [5, 9, 2];
    case 'up':    return [4, 8, 1];
    case 'center':return [4, 8, 2];
  }
}

export function renderBuddy(expression: Animation, gaze: Gaze): string[] {
  const rows = FRAMES[expression].map((r) => r.split(''));
  const glyph = EYE_GLYPH[expression];
  // Closed eyes don't point anywhere.
  const eyesClosed = expression === 'blink' || expression === 'sleep';
  const [lx, rx, ry] = eyeSpots(eyesClosed ? 'center' : gaze);
  rows[ry][lx] = glyph;
  rows[ry][rx] = glyph;
  return rows.map((r) => r.join(''));
}
