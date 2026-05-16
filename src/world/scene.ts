import { blank, place, toText, type AsciiLayer } from '../utils/compose';
import {
  renderBuddy,
  BUDDY_WIDTH,
  BUDDY_HEIGHT,
  type Animation,
  type Gaze,
} from '../character/frames';
import { buddyMotion } from '../character/motion';
import { tree, rock, sun, moon, starfield, ground } from './scenery';
import { weatherOverlay, type Weather } from './weather';
import { eventSprite, eventPosition, type WorldEvent } from './events';
import type { TimeOfDay } from '../state/worldStore';

export const SCENE_WIDTH = 31;
export const SCENE_HEIGHT = 14;

const GROUND_TOP = SCENE_HEIGHT - 2;
// Buddy's resting position — feet just above the ground line, centered.
const BUDDY_BASE_X = Math.floor((SCENE_WIDTH - BUDDY_WIDTH) / 2);
const BUDDY_BASE_Y = GROUND_TOP - BUDDY_HEIGHT;

export interface SceneInputs {
  frame: number;
  weather: Weather;
  timeOfDay: TimeOfDay;
  events: WorldEvent[];
  buddyAnimation: Animation;
  gaze: Gaze;
}

export function composeScene(input: SceneInputs): string {
  let scene: AsciiLayer = blank(SCENE_WIDTH, SCENE_HEIGHT);

  // Sky: stars at night
  if (input.timeOfDay === 'night') {
    scene = place(scene, starfield(SCENE_WIDTH, 3, input.frame), 0, 0);
  }

  // Sun or moon
  if (input.timeOfDay === 'night') {
    scene = place(scene, moon, SCENE_WIDTH - 7, 0);
  } else if (input.timeOfDay === 'dusk') {
    scene = place(scene, sun, SCENE_WIDTH - 7, 3);
  } else {
    scene = place(scene, sun, SCENE_WIDTH - 7, 0);
  }

  // Midground scenery
  scene = place(scene, tree, 1, SCENE_HEIGHT - 6);
  scene = place(scene, rock, SCENE_WIDTH - 7, SCENE_HEIGHT - 5);

  // Ground line
  scene = place(scene, ground(SCENE_WIDTH), 0, GROUND_TOP);

  // Buddy (foreground) with bounce + sway motion applied
  const buddyFrame = renderBuddy(input.buddyAnimation, input.gaze);
  const motion = buddyMotion(input.frame, input.buddyAnimation);
  scene = place(
    scene,
    buddyFrame,
    BUDDY_BASE_X + motion.dx,
    BUDDY_BASE_Y + motion.dy,
  );

  // Weather overlay
  const overlay = weatherOverlay(input.weather, SCENE_WIDTH, SCENE_HEIGHT, input.frame);
  if (overlay) scene = place(scene, overlay, 0, 0);

  // Events on top of everything
  for (const event of input.events) {
    const sprite = eventSprite(event);
    const { x, y } = eventPosition(event, SCENE_WIDTH, SCENE_HEIGHT, input.frame);
    scene = place(scene, sprite, x, y);
  }

  return toText(scene);
}
