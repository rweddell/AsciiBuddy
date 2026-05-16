import type { AsciiLayer } from '../utils/compose';

export const tree: AsciiLayer = [
  '  /\\  ',
  ' /  \\ ',
  '/____\\',
  '  ||  ',
];

export const rock: AsciiLayer = [
  ' ___ ',
  '/   \\',
  '\\___/',
];

export const sun: AsciiLayer = [
  ' \\|/ ',
  '--*--',
  ' /|\\ ',
];

export const moon: AsciiLayer = [
  ' __  ',
  '(  ) ',
  ' \\_) ',
];

export function ground(width: number): AsciiLayer {
  return [
    '~'.repeat(width),
    '.'.repeat(width),
  ];
}

const STAR_POSITIONS: ReadonlyArray<readonly [number, number]> = [
  [2, 0], [9, 0], [17, 0], [24, 1],
  [5, 1], [13, 1], [21, 0],
  [3, 2], [11, 2], [19, 2], [26, 2],
];

export function starfield(width: number, height: number, frame: number): AsciiLayer {
  const grid = Array.from({ length: height }, () => ' '.repeat(width).split(''));
  const slow = Math.floor(frame / 4);
  for (const [x, y] of STAR_POSITIONS) {
    if (x < width && y < height) {
      // Twinkle: stars flicker on/off as the animation clock advances
      const seed = (x * 7 + y * 13) % 11;
      const visible = ((slow + seed) % 11) < 9;
      grid[y][x] = visible ? '.' : ' ';
    }
  }
  return grid.map((row) => row.join(''));
}
