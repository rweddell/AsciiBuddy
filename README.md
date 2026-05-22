# AsciiBuddy

A Tomagotchi-style mobile app — care for an ASCII-art character that lives in a
tiny ASCII world with weather, a day/night cycle, and a mind of its own. Feed it,
name it, pet it, and watch it bounce around, look at things, and chatter.

Built with **Expo** (SDK 54) + **React Native** + **TypeScript**.

---

## Prerequisites

- **Node.js LTS** (version 20 or newer) — https://nodejs.org
- A web browser (for the fastest testing path), and/or
- The **Expo Go** app on your phone — App Store (iOS) or Play Store (Android)

## Setup

Install dependencies once, from the project root:

```bash
npm install
```

---

## Testing the app

There are three ways to run AsciiBuddy. You don't need a phone — the web option
runs the whole app on your computer.

### Option 1 — Web browser (fastest, no phone needed)

```bash
npm run web
```

This starts the dev server and opens AsciiBuddy in your browser (usually
`http://localhost:8081`; if that port is busy Expo picks the next one and prints
the real URL). Because this app is text + taps, the browser behaves almost
identically to a phone:

- Tapping the world pets the buddy; the food buttons feed it
- Saved progress persists across refreshes (via browser storage)
- Editing a file hot-reloads the page instantly

### Option 2 — On your phone (Expo Go)

```bash
npm run start
```

A QR code appears in the terminal. Then:

- **iPhone** — open the **Camera** app, point it at the QR code, tap the banner
- **Android** — open **Expo Go**, choose "Scan QR code"

The app loads on your phone and hot-reloads when you save files.

> Your phone and computer must be on the **same Wi-Fi network**. If they aren't
> (or the QR won't connect), use tunnel mode instead:
> ```bash
> npm run tunnel
> ```

### Option 3 — Android emulator

Requires **Android Studio** with a virtual device created (Device Manager → create
a Pixel device). Then:

```bash
npm run android
```

> An iOS Simulator is **not available on Windows** (it needs macOS + Xcode). On
> Windows, test iOS with Expo Go on a real iPhone.

---

## Type checking

The project is TypeScript. To verify there are no type errors:

```bash
npm run typecheck
```

This runs `tsc --noEmit` and should finish with no output.

---

## What you should see when it works

1. **First launch** — a naming screen with a buddy preview. Enter a name and tap
   "name them".
2. **Main screen** — the buddy sits in a small world: ground, a tree, a rock, and
   a sun or moon depending on the time of day.
3. **It's alive** — the buddy gently bounces and sways, blinks, glances around at
   the scenery, and pops up speech bubbles ("la la la~", "i'm so hungry...").
4. **Interactions**
   - Tap the world → the buddy reacts happily and says something
   - Tap a food button → the buddy eats and its FOOD bar rises
   - The `look around` toggle controls whether the buddy tracks things with its eyes
5. Over time the FOOD / MOOD / REST bars drift down; weather and the day/night
   cycle change on their own.

---

## Troubleshooting

**White/blank screen on web**
- Hard-refresh the browser: `Ctrl+Shift+R`
- Restart with a cleared cache: `npx expo start --web --clear`
- Open the browser console (`F12` → Console tab) and read the red error — that
  message names the actual problem

**QR code won't connect (Option 2)**
- Confirm phone and computer are on the same Wi-Fi
- Otherwise use `npm run tunnel`

**"Port already in use"**
- Expo automatically falls back to the next free port — use the URL it prints,
  not a hard-coded one

**Changes not showing up**
- Save the file again, or restart the dev server with `--clear` to drop stale
  Metro cache
