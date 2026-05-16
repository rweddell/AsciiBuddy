import type { AsciiLayer } from '../utils/compose';

export type Weather = 'clear' | 'rain' | 'snow' | 'wind';

export function rainFrame(width: number, height: number, frame: number): AsciiLayer {
  const rows: string[] = [];
  for (let y = 0; y < height; y++) {
    let row = '';
    for (let x = 0; x < width; x++) {
      // Diagonal rain streaks that shift with the animation clock
      row += ((x + y - frame) % 5 === 0) ? '/' : ' ';
    }
    rows.push(row);
  }
  return rows;
}

export function snowFrame(width: number, height: number, frame: number): AsciiLayer {
  const rows: string[] = [];
  const slow = Math.floor(frame / 2);
  for (let y = 0; y < height; y++) {
    let row = '';
    for (let x = 0; x < width; x++) {
      const v = (x * 3 + y * 7 + slow) % 17;
      row += v === 0 ? '*' : v === 1 ? '.' : ' ';
    }
    rows.push(row);
  }
  return rows;
}

export function windFrame(width: number, height: number, frame: number): AsciiLayer {
  const rows: string[] = [];
  const offset = frame % width;
  for (let y = 0; y < height; y++) {
    if (y === 2 || y === 5 || y === 7) {
      let row = '';
      for (let x = 0; x < width; x++) {
        const px = (x + offset + y * 4) % width;
        row += px < 3 ? '~' : px < 4 ? '-' : ' ';
      }
      rows.push(row);
    } else {
      rows.push(' '.repeat(width));
    }
  }
  return rows;
}

export function weatherOverlay(
  weather: Weather,
  width: number,
  height: number,
  frame: number,
): AsciiLayer | null {
  switch (weather) {
    case 'rain': return rainFrame(width, height, frame);
    case 'snow': return snowFrame(width, height, frame);
    case 'wind': return windFrame(width, height, frame);
    case 'clear': return null;
  }
}
