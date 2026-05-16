export type AsciiLayer = string[];

export function blank(width: number, height: number): AsciiLayer {
  return Array.from({ length: height }, () => ' '.repeat(width));
}

export function place(
  base: AsciiLayer,
  sprite: AsciiLayer,
  x: number,
  y: number,
): AsciiLayer {
  if (base.length === 0) return base;
  const w = base[0].length;
  const h = base.length;
  const grid = base.map((row) => row.split(''));

  for (let dy = 0; dy < sprite.length; dy++) {
    const ty = y + dy;
    if (ty < 0 || ty >= h) continue;
    const row = sprite[dy];
    for (let dx = 0; dx < row.length; dx++) {
      const tx = x + dx;
      if (tx < 0 || tx >= w) continue;
      const c = row[dx];
      if (c !== ' ') grid[ty][tx] = c;
    }
  }
  return grid.map((row) => row.join(''));
}

export function layerAll(layers: AsciiLayer[]): AsciiLayer {
  if (layers.length === 0) return [];
  let result = layers[0];
  for (let i = 1; i < layers.length; i++) {
    result = place(result, layers[i], 0, 0);
  }
  return result;
}

export function toText(layer: AsciiLayer): string {
  return layer.join('\n');
}
