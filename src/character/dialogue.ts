import type { Weather } from '../world/weather';
import type { TimeOfDay } from '../state/worldStore';
import type { WorldEvent } from '../world/events';

export interface DialogueContext {
  hunger: number;
  mood: number;
  energy: number;
  weather: Weather;
  timeOfDay: TimeOfDay;
  events: WorldEvent[];
}

const FEED_LINES = [
  'yum!',
  'tasty~',
  'thank you!',
  'nom nom nom',
  'delicious!',
  'more please?',
  'my favorite~',
];

const PET_LINES = [
  'hehe~',
  'that tickles!',
  'i like you',
  'do that again!',
  '*happy wiggle*',
  'eee~ :)',
];

const HUNGRY_LINES = [
  "i'm so hungry...",
  'got any snacks?',
  'my tummy is rumbling',
  'feed me? please?',
];

const TIRED_LINES = [
  'so... sleepy...',
  'i need a nap',
  '*yawn*',
  'zzz...',
];

const SAD_LINES = [
  'i feel kinda blue',
  'pet me?',
  "i'm a little down",
  'could use a friend',
];

const HAPPY_LINES = [
  'what a great day!',
  'i feel wonderful',
  'life is good~',
  "i'm so happy!",
];

const WEATHER_LINES: Record<Weather, string[]> = {
  clear: ['what a clear sky', 'nice weather today', 'not a cloud up there'],
  rain: ['i like the rain', 'drip drop drip', 'the rain is calming'],
  snow: ['snow! so pretty~', "it's so cold!", 'catch a snowflake~'],
  wind: ['wheee, windy!', 'hold onto your hat!', 'the breeze tickles'],
};

const TIME_LINES: Record<TimeOfDay, string[]> = {
  dawn: ['good morning~', 'a brand new day!', '*big stretch*'],
  day: ['what a lovely day', 'the sun feels nice', 'days like this rule'],
  dusk: ['the sky is so orange', 'evening already?', 'sunset is the best'],
  night: ['the stars are out', "it's quiet at night", 'i wonder what is up there'],
};

const EVENT_LINES: Record<WorldEvent, string[]> = {
  shootingStar: ['a shooting star! wish~', 'did you see that?!', 'wow... a wish!'],
  bird: ['a birdie!', 'tweet tweet~', 'hello, little bird'],
  butterfly: ['ooh, a butterfly~', 'so fluttery!', 'come back, butterfly!'],
};

const IDLE_LINES = [
  'la la la~',
  'hmm hmm hmm',
  'i wonder...',
  '*looks around*',
  'what should we do?',
  'this is nice',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function reactionLine(kind: 'feed' | 'pet'): string {
  return pick(kind === 'feed' ? FEED_LINES : PET_LINES);
}

// Picks an ambient line, weighted toward whatever the buddy most "feels"
// right now — a strong need or a passing event wins over small talk.
export function ambientLine(ctx: DialogueContext): string {
  const pools: { weight: number; lines: string[] }[] = [];

  if (ctx.hunger > 75) pools.push({ weight: 5, lines: HUNGRY_LINES });
  if (ctx.energy < 20) pools.push({ weight: 4, lines: TIRED_LINES });
  if (ctx.mood < 30) pools.push({ weight: 4, lines: SAD_LINES });
  if (ctx.mood > 80) pools.push({ weight: 3, lines: HAPPY_LINES });
  if (ctx.events.length > 0) {
    pools.push({ weight: 5, lines: EVENT_LINES[ctx.events[0]] });
  }
  pools.push({ weight: 2, lines: WEATHER_LINES[ctx.weather] });
  pools.push({ weight: 2, lines: TIME_LINES[ctx.timeOfDay] });
  pools.push({ weight: 2, lines: IDLE_LINES });

  const total = pools.reduce((sum, p) => sum + p.weight, 0);
  let roll = Math.random() * total;
  for (const p of pools) {
    roll -= p.weight;
    if (roll <= 0) return pick(p.lines);
  }
  return pick(IDLE_LINES);
}
