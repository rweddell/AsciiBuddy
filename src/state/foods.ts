export interface Food {
  id: string;
  name: string;
  glyph: string;
  hungerValue: number;
}

export const FOODS: Food[] = [
  { id: 'berry', name: 'berry', glyph: 'o',  hungerValue: 12 },
  { id: 'apple', name: 'apple', glyph: '@',  hungerValue: 25 },
  { id: 'fish',  name: 'fish',  glyph: '<><',hungerValue: 40 },
  { id: 'cake',  name: 'cake',  glyph: '#',  hungerValue: 60 },
];
