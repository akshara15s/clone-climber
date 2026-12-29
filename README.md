# Clone Climber G0034

A 4-level pixel-art 2D puzzle-platformer built with HTML5 Canvas, CSS3, and Vanilla JavaScript. Record your last 4 seconds of movement, spawn a translucent clone echo to hold switches and pressure plates, and reach the exit before time runs out.

## Features
- **4 Distinct Levels**:
  1. **The First Echo** — Guided tutorial introducing movement, clone creation, and pressure plates.
  2. **Shifting Heights** — Moving horizontal/vertical platforms, switch-activated shifting bridges, and a 75s countdown.
  3. **Echoes of Danger** — Dark atmospheric stage with narrow ledges, spikes, moving saws, falling hazards, and sequential switches.
  4. **The Final Reflection** — Final gauntlet combining disappearing platforms, multi-step clone puzzles, and all hazard types.
- **Responsive Platforming**: Smooth acceleration/deceleration, coyote time, jump buffering, and variable jump height.
- **4-Second Clone Echo System**: Rolling movement recorder with interpolated replay and synchronized walk/jump/fall/land animations.
- **Complete Game Flow & Audio**: Main Menu, Level Select, How to Play, Settings (Mute/Unmute), Pause/Resume, Victory, Game Over, and procedural Web Audio SFX + background music.

## Controls
- **Move Left / Right**: `A` / `D` or `Left` / `Right` Arrow
- **Jump**: `W`, `Up` Arrow, or `Space`
- **Create Clone (4s Replay)**: `C`
- **Pause / Resume**: `Esc` or `P`
- **Retry Level**: `R`

## Objectives
1. Move around to record at least `0.4s` of movement.
2. Press `C` to spawn your clone echo and hold required switches/pressure plates.
3. Navigate moving, shifting, and disappearing platforms while avoiding hazards.
4. Reach the Exit Door before the countdown timer expires.

## Technologies Used
- **HTML5 Canvas** (`960×540`, 16:9 aspect ratio)
- **CSS3** (pixelated rendering & responsive viewport framing)
- **Vanilla JavaScript (ES6+)** (fixed-timestep `60 Hz` game loop, AABB collision system)
- **Web Audio API** (procedural retro sound effects and background music)

## Running Locally & Deployment
- **Local Server**: Serve the root directory with any static server (e.g., `npx serve .` or `python -m http.server 8080`) and open `http://localhost:8080`.
- **GitHub Pages / Vercel**: No build step required—deploy the repository root directly.
