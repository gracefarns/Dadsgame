# Cross Your Fingers Tour: The Wayne Chronicles

A slapstick family road-trip game for 1–12 players. Wayne leads the gang on another
"Cross Your Fingers Tour" through seven mishaps, from a sheep road crossing to the
Grand Canyon rim. One shared **Luck Meter** keeps everyone in it together.

- `index.html` is the whole game (Canvas 2D, no build step, no image or audio files).
- `config.js` holds the Supabase Realtime credentials used for online multiplayer.
- `manifest.webmanifest` and `icon.svg` let phones install the game to the home
  screen so it opens full screen.

Solo play works right away. Open `index.html` from any static web server.

## How a tour goes

1. **Intro.** The family rolls along on the bus while a welcome explains that the
   Cross Your Fingers Tour is headed for the Grand Canyon. Then the bus breaks
   down, smoke pours out, and everyone climbs off. **Skip intro** jumps ahead, and
   the intro plays only once per browser tab.
2. **Pick your traveler.** The whole family stands around the smoking bus. Tap or
   click someone (or use ◀ ▶ and Enter) to be them. In order: Wayne, Kristen,
   Jacob, Erin, Norah, Grant, Cooper, Sarah, Dallin, Matthew, Katie, Grace.
3. **Story scenes.** Before every stop, a short scene shows how the gang got there
   and a "Flashback!" postcard tells the moment from Wayne's childhood that the stop
   replays.
4. **How to play.** Each stop's instructions stay on screen until you press a
   button. Online, they wait until **everyone** has pressed (faces get a ✓). The
   host can press a second time to go on without stragglers.
5. Play the stop, see the results, and ride the bus (every window full of family)
   to the next one. After stop 7 comes the group photo.

To change any story or instruction text, edit the `STORY` and `HOWTO` lists in
`index.html`.

## 1. Create a free Supabase project

1. Sign up at <https://supabase.com> and click **New project**. The free tier is enough.
2. When it finishes, open **Project Settings → API** (called **Data API** in some
   dashboards) and copy:
   - **Project URL**, for example `https://abcdefghijkl.supabase.co`
   - **anon public** key (it starts with `eyJ…`; newer projects show a
     `sb_publishable_…` key, which also works)

## 2. Enable Realtime

Realtime is on by default for new projects. The game only uses **Broadcast** and
**Presence** channels, so you don't need any database tables or SQL.

- In **Project Settings → Realtime**, make sure public channels are allowed
  (**Allow public access** is on). If you turn on "private channels only", the game
  can't join rooms.

## 3. Paste the config

Edit `config.js`:

```js
window.CYFT_CONFIG = {
  SUPABASE_URL: 'https://abcdefghijkl.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOi...'
};
```

The anon key is designed to be public, so it's fine to commit and deploy it. Never
paste the `service_role` or secret key.

If `config.js` is left blank, the title screen says **"Multiplayer not configured"**
and only Solo is enabled.

## 4. Deploy

Both files must sit next to each other.

**Netlify Drop (no account setup):**
1. Put `index.html` and `config.js` in one folder.
2. Go to <https://app.netlify.com/drop> and drag the folder onto the page.
3. Netlify gives you a URL like `https://happy-sheep-123.netlify.app`.

**GitHub Pages:**
1. Push `index.html` and `config.js` to a GitHub repository.
2. Go to **Settings → Pages**, set *Source* to "Deploy from a branch", and pick your
   branch and the `/ (root)` folder.
3. After a minute the game is live at `https://<user>.github.io/<repo>/`.

The site needs to load the Supabase client from `cdn.jsdelivr.net` when someone
presses Host or Join.

## 5. Play together and share the link

1. One person (the "driver") presses **Host**. They get a 4-letter room code such as
   `KTRW`, plus a share link: `https://your-site/?room=KTRW`.
2. Everyone else opens that link, which joins automatically, or presses **Join** and
   types the code.
3. Each player types a name, taps an unclaimed traveler by the bus and presses
   **Ready**. The
   host presses **Start Tour** once at least one player is ready.

Notes:
- A room holds 12 players. A 13th player gets a friendly "This bus is full" message.
- People who arrive during a stop wait in the lobby and board at the next stop.
- If someone drops, they have 60 seconds to rejoin (reload or reopen the link with
  the same name) and keep their character.
- If the host leaves, everyone sees **"Host left the tour"** and goes back to the title.
- The host's browser runs the game. Keep that tab open and in front, because the game
  pauses when the host's tab is hidden.

## Playing on phones

Most of the family will play on phones, so the game is built for that:

- **Turn the phone sideways.** The game is landscape only. In portrait it shows a
  "rotate your phone" picture.
- **Full screen.** On Android, tapping Solo, Host or Join switches to full screen
  and locks landscape. The ⛶ button toggles it at any time.
- **iPhone.** Safari can't hide its bars for web pages. For true full screen, tap
  **Share → Add to Home Screen**, then open the game from the new home-screen icon.
  The title screen shows this tip on iPhones.
- **Touch controls** appear only during play. On phones the picture shrinks a
  little during the tour so the buttons get their own columns beside it and never
  cover the game. ◀ is on the left, ▶ is on the right, and JUMP / DUCK appear on
  both sides, so whichever thumb isn't steering can press them. Hit areas are
  bigger than the buttons, and you can slide a thumb from one button to the next.
- **Per-stop buttons:** the sheep crossing also takes taps on the road (hop
  forward) and swipes (hop that way). The stanchion wiggle gets one big ◀ ▶ per
  thumb. HIDE and DUCK latch: a quick tap keeps you down until you tap again,
  while holding works as a normal hold. The shootout has no buttons; just tap a
  gopher.
- **No accidental zoom.** Double-tap zoom, pinch zoom, long-press menus and page
  scrolling are all switched off, and if a phone zooms in anyway the game snaps
  back.
- The margins around the picture are a calm, still pattern. Pause sits above the
  left button column, and mute and full screen above the right one.

**Testing without Supabase:** add `?local=1` to the URL (for example
`index.html?local=1`). Rooms then work between tabs of the same browser, which is
handy for trying multiplayer on one computer.

## Controls

| Action | Keyboard | Touch | Mouse |
|---|---|---|---|
| Continue (story / how to play) | Space, E or F | Tap anywhere | Click |
| Move / hop / lean | Arrows or WASD | ◀ ▶ ▲ ▼ | |
| Jump | Space or Up | JUMP | |
| Duck / steady | Down or S | ▼ | |
| Fire | F | FIRE (or tap the scene) | Click |
| Interact | E (or Enter) | ACT | |
| Pause | P or Esc | ⏸ | |
| Mute | M | 🔊 | |

In the Gopher Shootout you aim with the mouse, by tapping, or with the arrow keys.

## The seven stops

1. **Boo Boo Raisins' Road Crossing**: every player is a sheep. Hop across the road.
2. **Grandpa's Trough Party**: carry fizzy bottles to the trough and hide from Grandpa.
3. **Stuck in the Stanchion**: alternate ◀ ▶ together to wiggle Wayne free.
4. **Milkman Lockdown**: slam and lock every barn door, and duck under low beams.
5. **Fence Fall**: balance along your own fence rail, or splash into the manure.
6. **Gopher Shootout**: a team shooting gallery. Don't hit Boo Boo!
7. **The Grand Canyon Rim**: run the rim together, then pose for the group photo.

## Tuning

All the numbers live in the `CONFIG` object at the top of the script in
`index.html`: Luck costs, network tick rate, music tempo, level
timings and more. Outfits and colors are in `CHARACTERS`.

## Art style

Everything is drawn as chunky pixel art at runtime, so there are still no image
files. The world is painted on a small 320×180 canvas and scaled up with crisp
nearest-neighbour pixels (`PIX` = 4 screen units per art pixel).

- Each traveler is built pixel by pixel from their entry in `CHARACTERS`, which
  sets hair style and colour, cap, glasses, beard, top pattern, legs and shoes.
  Each traveler's size comes from `CONFIG`, so the family still lines up to scale.
  Heights aren't shown anywhere in the game.
- Bus seats are set in `BUS_SEATS`, as window number and left/right side.
- Animals, vehicles and props are drawn once, snapped to the pixel grid, given
  the navy outline (`OUTLINE` in the pixel-engine section), and cached.
- Text uses a built-in pixel font (`FONT_SRC`). If you add new symbols to signs
  or messages, add glyphs there; anything missing falls back to a system font.
