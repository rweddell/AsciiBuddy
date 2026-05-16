# AsciiBuddy

A Tomagotchi-style mobile app where the player cares for an ASCII-art character that lives in a tiny ASCII world with weather and scenery.

Inspired by Claude's ability to spin up little ASCII characters in the terminal — same vibe, but persistent, interactive, and on a phone.

## What the app does

- **The buddy**: an ASCII character (multi-line string of glyphs) with state — hunger, mood, energy, name. State changes over time and in response to player actions.
- **Interactions**:
  - **Feed** — give the buddy food from an inventory; affects hunger/mood.
  - **Name** — set a name on first launch (or rename later).
  - **Touch** — tap the buddy to get a reaction frame (wiggle, blink, smile).
- **The world**: a small ASCII scene around the buddy — ground, sky, props (tree, rock, sun, moon). Weather (clear, rain, snow, wind) and time-of-day cycle affect what's drawn. Occasional events (shooting star, bird flies by).

## Tech stack

- **Expo (managed workflow)** — cross-platform iOS/Android with one codebase, no native build tools required for development.
- **React Native** with **TypeScript**.
- **Zustand** for global state (buddy stats, world state, inventory). Persisted to disk with `@react-native-async-storage/async-storage`.
- **react-native-reanimated** if/when we need smoother animations than `setInterval` + `useState`.
- Monospace font: ships with platforms (`Courier` on iOS, `monospace` on Android) — or bundle one (e.g. `Fira Code`) via `expo-font` for consistency.

## Project layout

```
/src
  /character     ASCII frames, animation state machines, reaction logic
  /world         scenery composition, weather, day/night, events
  /state         zustand stores (buddy, world, inventory) + persistence
  /screens       Main, Name, Inventory
  /components    reusable UI (StatBar, AsciiCanvas, ActionButton)
  /assets/ascii  multi-line string art exported as TS modules
  /utils         RNG, tick scheduler, frame helpers
App.tsx
```

## ASCII rendering conventions

- Every frame is a `string` (newline-separated) or `string[]` of fixed width — pad with spaces so columns align.
- Render with a single `<Text>` using a monospace `fontFamily` and a small `lineHeight` (e.g. `fontSize: 14`, `lineHeight: 16`).
- Compose scenes by **layering** strings of the same dimensions: background (sky) → midground (scenery) → foreground (buddy) → overlays (weather, dialog). Layering is character-wise: non-space chars from the upper layer overwrite the lower; spaces are transparent. There's a helper for this in `src/utils/compose.ts`.
- Animations are **frame arrays** cycled by a tick. Keep frames short (2–6 frames) and let the global tick drive them so everything stays in sync.

## State model (sketch)

- `BuddyState`: `{ name, hunger: 0–100, mood: 0–100, energy: 0–100, age, currentAnimation }`
- `WorldState`: `{ timeOfDay, weather, activeEvents[], tick }`
- A single tick (e.g. every 1s in foreground, less frequent in background) advances both. Stats decay slowly; weather rolls dice on transitions.

## Local development

### One-time install (Windows)
1. Install **Node.js LTS** (≥ 20) from nodejs.org.
2. Install the **Expo Go** app on your phone (App Store / Play Store).
3. From the project root: `npm install`.

### Run it
- `npx expo start` — starts the dev server, prints a QR code.
- Scan the QR code with the Expo Go app (iPhone: use the Camera app; Android: scan inside Expo Go). The app loads on your phone and reloads automatically when you save files.
- Press `w` in the terminal to open a web preview (handy for quick layout checks; some native features won't work).

### Optional local emulators
- **Android emulator**: install Android Studio → create an AVD → press `a` in `expo start` to launch.
- **iOS simulator**: requires macOS + Xcode. Not available on Windows. Use Expo Go on a real iPhone instead, or use EAS Build (below) when you need a real iOS build.

### Building for the stores
- `npx eas build --platform android` — builds an Android `.apk`/`.aab` in the cloud.
- `npx eas build --platform ios` — builds for iOS in the cloud (works from Windows, no Mac needed). Requires an Apple Developer account ($99/yr) to install on a device or ship to TestFlight.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npx expo start` | Start dev server |
| `npx expo start --tunnel` | Use tunnel mode if your phone and PC aren't on the same network |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npx expo install <pkg>` | Add a dependency (uses versions known compatible with the SDK) |

## Design principles

- **ASCII first, UI second.** Touch targets and controls exist to serve the buddy and world. Don't bury the ASCII behind chrome.
- **Frames are data.** Keep art in `src/assets/ascii/*.ts` as plain string exports. Easy to edit, diff, and review.
- **Deterministic ticks.** All animation and decay is driven by a single tick counter so we can scrub, replay, and test.
- **No backend yet.** Everything is local. Persistence is AsyncStorage. Defer cloud sync until there's a reason for it.
