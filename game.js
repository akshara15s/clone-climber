/* ==========================================================================
   Clone Climber G0034 — Phase 02 Environment & Level Layout
   --------------------------------------------------------------------------
   Scope (Phase 02 only):
     - Preserve Phase 01 core engine, 960x540 canvas & fixed-timestep loop
     - Render colorful, pixel-art-inspired sky background (PX = 3 virtual grid)
     - Build a single-screen level layout with ground & floating platforms
     - Add layered decorative scenery (clouds, mountains, hills, trees,
       bushes, flowers, mushrooms, signpost, crates, vines, water, summit arch)
     - No player physics, input movement, collisions, or clone mechanics yet
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. CONFIGURATION
  // ------------------------------------------------------------------------
  const PX = 3; // Virtual pixel scale: 960x540 canvas = 320x180 pixel art grid

  const CONFIG = Object.freeze({
    title: "CLONE CLIMBER",
    code: "G0034",
    phase: "PHASE 29",
    subtitle: "FINAL POLISH, PARTICLES & TRANSITIONS",
    canvasWidth: 960,
    canvasHeight: 540,
    pixelScale: PX,
    fixedDelta: 1 / 60,
    maxDelta: 0.05,
    ambientParticleCount: 22,
    palette: Object.freeze({
      // Daylight stepped sky bands
      skyBands: Object.freeze([
        "#2b7de9",
        "#3b96f0",
        "#55aff8",
        "#78c8ff",
        "#9edeff",
        "#c6efff",
        "#e2f8ff",
      ]),
      sunCore: "#fff9cc",
      sunMid: "#ffe36e",
      sunHalo: "rgba(255, 232, 128, 0.35)",

      // Clouds
      cloudLight: "#ffffff",
      cloudMid: "#eef8ff",
      cloudShade: "#c4e2f7",

      // Distant parallax scenery
      mountainFar: "#7ca8d8",
      mountainLight: "#9ec4eb",
      mountainSnow: "#eef7ff",
      hillMid: "#4ca38c",
      hillLight: "#6fc4a5",
      hillShade: "#357f70",
      treelineFar: "#2d7c5b",
      treelineLight: "#429d74",

      // Playable terrain (high contrast vs background)
      outlineDark: "#241921",
      grassHighlight: "#6be85a",
      grassMain: "#38c149",
      grassMid: "#24963e",
      grassShade: "#186b32",
      dirtLight: "#ad734a",
      dirtMain: "#8c5736",
      dirtDark: "#6a3e28",
      dirtDeep: "#4d2b1d",
      rockLight: "#9aa0a8",
      rockMain: "#747b85",
      rockDark: "#515761",

      // Summit carved stone accents
      ruinLight: "#e2edf8",
      ruinMain: "#b0c4d9",
      ruinShade: "#7088a3",
      ruinDark: "#3e5269",
      goldLight: "#fde68a",
      goldMain: "#f59e0b",
      goldDark: "#b45309",
      runeGlow: "#38bdf8",
      runeBright: "#aef0ff",

      // Water basins
      waterFoam: "#b8fbff",
      waterTop: "#33d1e6",
      waterMid: "#149bb8",
      waterDeep: "#0b6e8a",

      // Decorative foliage & props
      pineLight: "#44c25e",
      pineMain: "#249448",
      pineDark: "#166636",
      trunkLight: "#8a5a3a",
      trunkDark: "#593622",
      woodLight: "#d49a60",
      woodMain: "#b0723e",
      woodDark: "#7a4a27",
      bushLight: "#5ed658",
      bushMain: "#2ea846",
      bushDark: "#1c7336",
      berryRed: "#ff4d6d",
      flowerYellow: "#ffd43b",
      flowerWhite: "#ffffff",
      flowerCoral: "#ff6b6b",
      vineLight: "#4ed15f",
      vineDark: "#21873c",

      // UI / Title accents
      uiBg: "rgba(18, 28, 45, 0.78)",
      uiBorder: "#7dd3fc",
      uiText: "#f8fafc",
      uiSub: "#bae6fd",
      statusOnline: "#34d399",
    }),
  });

  // ------------------------------------------------------------------------
  // 2. GAME STATES (Extensible for future phases)
  // ------------------------------------------------------------------------
  const GameState = Object.freeze({
    BOOT: "BOOT",
    MENU: "MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    HOW_TO_PLAY: "HOW_TO_PLAY",
    SETTINGS: "SETTINGS",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    VICTORY: "VICTORY",
    GAME_OVER: "GAME_OVER",
  });

  // ------------------------------------------------------------------------
  // 3. LEVEL 1: THE FIRST ECHO (Beginner-friendly guided room)
  // ------------------------------------------------------------------------
  const LEVEL_01 = Object.freeze({
    id: "LEVEL_01_THE_FIRST_ECHO",
    name: "THE FIRST ECHO",
    spawnHint: Object.freeze({ x: 96, y: 480 }),
    goalHint: Object.freeze({ x: 810, y: 330 }),
    exitDoor: Object.freeze({ x: 804, y: 276, w: 36, h: 54 }),
    platforms: Object.freeze([
      // Solid beginner-friendly ground floor (no hazards)
      Object.freeze({ id: "ground-main", x: 0, y: 480, w: 960, h: 60, kind: "ground" }),
      // Simple stepping platform
      Object.freeze({ id: "step-mid", x: 360, y: 405, w: 120, h: 24, kind: "floating", vines: [24, 90] }),
      // Exit terrace on the right
      Object.freeze({ id: "exit-terrace", x: 720, y: 330, w: 180, h: 27, kind: "summit" }),
    ]),
    waterBasins: Object.freeze([]),
    interactables: Object.freeze([
      Object.freeze({
        id: "plate-echo",
        kind: "pressure_plate",
        x: 342,
        y: 474,
        w: 42,
        h: 6,
        linkedPlatformId: "bridge-echo",
      }),
    ]),
    designatedPlatforms: Object.freeze([
      Object.freeze({
        id: "bridge-echo",
        x: 525,
        y: 360,
        w: 150,
        h: 15,
        kind: "designated",
      }),
    ]),
    decorations: Object.freeze({
      trees: Object.freeze([
        { x: 45, y: 480, scale: 2 },
        { x: 915, y: 480, scale: 2 },
      ]),
      bushes: Object.freeze([
        { x: 168, y: 480, w: 48, berries: true },
        { x: 540, y: 480, w: 54, berries: false },
        { x: 630, y: 480, w: 42, berries: true },
      ]),
      flowers: Object.freeze([
        { x: 24, y: 480, color: "yellow" },
        { x: 144, y: 480, color: "white" },
        { x: 270, y: 480, color: "coral" },
        { x: 474, y: 480, color: "yellow" },
        { x: 720, y: 480, color: "white" },
        { x: 864, y: 480, color: "coral" },
      ]),
      mushrooms: Object.freeze([
        { x: 420, y: 405 },
        { x: 756, y: 330 },
      ]),
      signposts: Object.freeze([{ x: 111, y: 480 }]),
      crates: Object.freeze([
        { x: 780, y: 480, size: 24 },
        { x: 804, y: 480, size: 18 },
      ]),
      ruinPillars: Object.freeze([
        { x: 675, y: 480, h: 36 },
      ]),
      tufts: Object.freeze([
        30, 120, 228, 300, 444, 510, 600, 744, 840,
      ]),
    }),
  });

  // ------------------------------------------------------------------------
  // 3B. LEVEL 2: SHIFTING HEIGHTS (Twilight theme, moving platforms & clone switches)
  // ------------------------------------------------------------------------
  const LEVEL_02 = Object.freeze({
    id: "LEVEL_02_SHIFTING_HEIGHTS",
    name: "SHIFTING HEIGHTS",
    theme: "twilight",
    timeLimit: 300,
    spawnHint: Object.freeze({ x: 66, y: 480 }),
    goalHint: Object.freeze({ x: 128, y: 235 }),
    exitDoor: Object.freeze({ x: 110, y: 181, w: 36, h: 54 }),
    platforms: Object.freeze([
      Object.freeze({ id: "l2-ground-left", x: 0, y: 480, w: 320, h: 60, kind: "ground" }),
      Object.freeze({ id: "l2-ground-right", x: 640, y: 480, w: 320, h: 60, kind: "ground" }),
      Object.freeze({ id: "l2-step-center", x: 430, y: 435, w: 150, h: 24, kind: "floating", vines: [30, 114] }),
      Object.freeze({ id: "l2-elev-left", x: 80, y: 385, w: 190, h: 24, kind: "floating", vines: [30, 114] }),
      Object.freeze({ id: "l2-elev-mid", x: 310, y: 315, w: 190, h: 24, kind: "floating", vines: [24, 108] }),
      Object.freeze({ id: "l2-summit", x: 70, y: 235, w: 220, h: 27, kind: "summit" }),
    ]),
    movingPlatforms: Object.freeze([
      Object.freeze({
        id: "l2-move-low",
        baseX: 280,
        baseY: 455,
        w: 160,
        h: 24,
        axis: "x",
        range: 160,
        speed: 45,
        kind: "moving",
      }),
      Object.freeze({
        id: "l2-move-vert",
        baseX: 610,
        baseY: 310,
        w: 140,
        h: 24,
        axis: "y",
        range: 90,
        speed: 40,
        kind: "moving",
      }),
    ]),
    waterBasins: Object.freeze([
      Object.freeze({ x: 320, y: 504, w: 320, h: 36 }),
    ]),
    interactables: Object.freeze([
      Object.freeze({
        id: "plate-2a",
        kind: "pressure_plate",
        x: 840,
        y: 474,
        w: 42,
        h: 6,
        linkedPlatformId: "bridge-2a",
      }),
      Object.freeze({
        id: "plate-2b",
        kind: "pressure_plate",
        x: 380,
        y: 309,
        w: 42,
        h: 6,
        linkedPlatformId: "bridge-2b",
      }),
    ]),
    shiftingPlatforms: Object.freeze([
      Object.freeze({
        id: "l2-shift-mid",
        linkedInteractableId: "plate-2a",
        baseX: 540,
        baseY: 360,
        targetX: 485,
        targetY: 315,
        w: 150,
        h: 18,
        speed: 180,
        kind: "shifting",
      }),
      Object.freeze({
        id: "l2-shift-upper",
        linkedInteractableId: "plate-2b",
        baseX: 250,
        baseY: 165,
        targetX: 245,
        targetY: 265,
        w: 110,
        h: 18,
        speed: 180,
        kind: "shifting",
      }),
    ]),
    designatedPlatforms: Object.freeze([]),
    decorations: Object.freeze({
      trees: Object.freeze([
        { x: 36, y: 480, scale: 1 },
        { x: 924, y: 480, scale: 2 },
      ]),
      bushes: Object.freeze([
        { x: 150, y: 480, w: 48, berries: true },
        { x: 744, y: 480, w: 48, berries: false },
      ]),
      flowers: Object.freeze([
        { x: 120, y: 345, color: "coral" },
        { x: 438, y: 270, color: "yellow" },
      ]),
      mushrooms: Object.freeze([
        { x: 180, y: 180 },
      ]),
      signposts: Object.freeze([]),
      crates: Object.freeze([
        { x: 750, y: 480, size: 24 },
      ]),
      ruinPillars: Object.freeze([
        { x: 192, y: 480, h: 33 },
      ]),
      tufts: Object.freeze([24, 96, 132, 732, 810, 894]),
    }),
  });

  // ------------------------------------------------------------------------
  // 3C. LEVEL 3: ECHOES OF DANGER (Dark atmospheric, narrow platforms & hazards)
  // ------------------------------------------------------------------------
  const LEVEL_03 = Object.freeze({
    id: "LEVEL_03_ECHOES_OF_DANGER",
    name: "ECHOES OF DANGER",
    theme: "abyss",
    timeLimit: 180,
    spawnHint: Object.freeze({ x: 54, y: 480 }),
    goalHint: Object.freeze({ x: 108, y: 165 }),
    exitDoor: Object.freeze({ x: 90, y: 111, w: 36, h: 54 }),
    platforms: Object.freeze([
      Object.freeze({ id: "l3-ground-left", x: 0, y: 480, w: 150, h: 60, kind: "ground" }),
      Object.freeze({ id: "l3-ground-mid", x: 420, y: 480, w: 120, h: 60, kind: "ground" }),
      Object.freeze({ id: "l3-ground-right", x: 810, y: 480, w: 150, h: 60, kind: "ground" }),
      Object.freeze({ id: "l3-narrow-1", x: 186, y: 405, w: 132, h: 21, kind: "floating", vines: [24] }),
      Object.freeze({ id: "l3-narrow-2", x: 576, y: 405, w: 132, h: 21, kind: "floating", vines: [48] }),
      Object.freeze({ id: "l3-elev-1", x: 336, y: 330, w: 132, h: 21, kind: "floating", vines: [18] }),
      Object.freeze({ id: "l3-elev-2", x: 516, y: 330, w: 132, h: 21, kind: "floating", vines: [54] }),
      Object.freeze({ id: "l3-elev-3", x: 696, y: 255, w: 132, h: 21, kind: "floating", vines: [30] }),
      Object.freeze({ id: "l3-elev-4", x: 468, y: 195, w: 144, h: 21, kind: "floating", vines: [42] }),
      Object.freeze({ id: "l3-summit", x: 60, y: 165, w: 132, h: 27, kind: "summit" }),
    ]),
    movingPlatforms: Object.freeze([]),
    shiftingPlatforms: Object.freeze([
      Object.freeze({
        id: "l3-shift-1",
        linkedInteractableId: "switch-3b",
        baseX: 255,
        baseY: 255,
        targetX: 255,
        targetY: 180,
        w: 96,
        h: 18,
        speed: 190,
        kind: "shifting",
      }),
    ]),
    designatedPlatforms: Object.freeze([]),
    waterBasins: Object.freeze([]),
    hazards: Object.freeze([
      Object.freeze({ id: "l3-haz-1", x: 150, y: 516, w: 270, h: 24 }),
      Object.freeze({ id: "l3-haz-2", x: 540, y: 516, w: 270, h: 24 }),
      Object.freeze({ id: "l3-haz-3", x: 558, y: 318, w: 30, h: 12 }),
    ]),
    movingHazards: Object.freeze([
      Object.freeze({
        id: "l3-saw-1",
        baseX: 285,
        baseY: 360,
        w: 21,
        h: 21,
        axis: "x",
        range: 210,
        speed: 110,
      }),
    ]),
    fallingHazards: Object.freeze([
      Object.freeze({ id: "l3-drop-1", x: 390, w: 18, h: 24, delay: 1.5, speed: 320 }),
      Object.freeze({ id: "l3-drop-2", x: 645, w: 18, h: 24, delay: 3.0, speed: 320 }),
    ]),
    interactables: Object.freeze([
      Object.freeze({
        id: "plate-3a",
        kind: "pressure_plate",
        sequenceOrder: 1,
        x: 459,
        y: 474,
        w: 42,
        h: 6,
        linkedPlatformId: "l3-shift-1",
      }),
      Object.freeze({
        id: "switch-3b",
        kind: "switch",
        sequenceOrder: 2,
        requiresId: "plate-3a",
        x: 753,
        y: 234,
        w: 21,
        h: 21,
        linkedPlatformId: "l3-shift-1",
        holdDuration: 6.0,
      }),
    ]),
    decorations: Object.freeze({
      trees: Object.freeze([]),
      bushes: Object.freeze([]),
      flowers: Object.freeze([]),
      mushrooms: Object.freeze([
        { x: 96, y: 480 },
        { x: 864, y: 480 },
      ]),
      signposts: Object.freeze([]),
      crates: Object.freeze([]),
      ruinPillars: Object.freeze([
        { x: 24, y: 480, h: 42 },
        { x: 900, y: 480, h: 42 },
      ]),
      tufts: Object.freeze([]),
    }),
  });

  // ------------------------------------------------------------------------
  // 3D. LEVEL 4: THE FINAL REFLECTION (Final stage combining all mechanics)
  // ------------------------------------------------------------------------
  const LEVEL_04 = Object.freeze({
    id: "LEVEL_04_THE_FINAL_REFLECTION",
    name: "THE FINAL REFLECTION",
    theme: "celestial",
    timeLimit: 210,
    spawnHint: Object.freeze({ x: 45, y: 480 }),
    goalHint: Object.freeze({ x: 93, y: 150 }),
    exitDoor: Object.freeze({ x: 75, y: 96, w: 36, h: 54 }),
    platforms: Object.freeze([
      Object.freeze({ id: "l4-ground-left", x: 0, y: 480, w: 135, h: 60, kind: "ground" }),
      Object.freeze({ id: "l4-ground-mid", x: 345, y: 480, w: 120, h: 60, kind: "ground" }),
      Object.freeze({ id: "l4-ground-right", x: 660, y: 480, w: 135, h: 60, kind: "ground" }),
      Object.freeze({ id: "l4-step-1", x: 504, y: 405, w: 132, h: 21, kind: "floating", vines: [24] }),
      Object.freeze({ id: "l4-elev-right", x: 642, y: 270, w: 132, h: 21, kind: "floating", vines: [42] }),
      Object.freeze({ id: "l4-elev-mid", x: 492, y: 225, w: 132, h: 21, kind: "floating", vines: [30] }),
      Object.freeze({ id: "l4-summit", x: 45, y: 150, w: 150, h: 27, kind: "summit" }),
    ]),
    disappearingPlatforms: Object.freeze([
      Object.freeze({
        id: "l4-dis-top",
        x: 225,
        y: 180,
        w: 132,
        h: 21,
        cycleDuration: 4.0,
        activeDuration: 2.6,
        phaseOffset: 0,
      }),
    ]),
    movingPlatforms: Object.freeze([
      Object.freeze({
        id: "l4-move-x",
        baseX: 165,
        baseY: 450,
        w: 96,
        h: 18,
        axis: "x",
        range: 120,
        speed: 85,
        kind: "moving",
      }),
      Object.freeze({
        id: "l4-move-y",
        baseX: 825,
        baseY: 270,
        w: 96,
        h: 18,
        axis: "y",
        range: 180,
        speed: 75,
        kind: "moving",
      }),
    ]),
    shiftingPlatforms: Object.freeze([
      Object.freeze({
        id: "l4-shift-top",
        linkedInteractableId: "switch-4b",
        baseX: 375,
        baseY: 285,
        targetX: 375,
        targetY: 210,
        w: 108,
        h: 18,
        speed: 200,
        kind: "shifting",
      }),
    ]),
    designatedPlatforms: Object.freeze([]),
    waterBasins: Object.freeze([]),
    hazards: Object.freeze([
      Object.freeze({ id: "l4-haz-1", x: 135, y: 516, w: 210, h: 24 }),
      Object.freeze({ id: "l4-haz-2", x: 465, y: 516, w: 195, h: 24 }),
    ]),
    movingHazards: Object.freeze([
      Object.freeze({
        id: "l4-saw-1",
        baseX: 255,
        baseY: 360,
        w: 21,
        h: 21,
        axis: "x",
        range: 180,
        speed: 120,
      }),
      Object.freeze({
        id: "l4-saw-2",
        baseX: 486,
        baseY: 165,
        w: 21,
        h: 21,
        axis: "y",
        range: 105,
        speed: 95,
      }),
    ]),
    fallingHazards: Object.freeze([
      Object.freeze({ id: "l4-drop-1", x: 540, w: 18, h: 24, delay: 1.8, speed: 340 }),
      Object.freeze({ id: "l4-drop-2", x: 315, w: 18, h: 24, delay: 2.4, speed: 340 }),
    ]),
    interactables: Object.freeze([
      Object.freeze({
        id: "plate-4a",
        kind: "pressure_plate",
        sequenceOrder: 1,
        x: 384,
        y: 474,
        w: 42,
        h: 6,
        linkedPlatformId: "l4-shift-top",
      }),
      Object.freeze({
        id: "switch-4b",
        kind: "switch",
        sequenceOrder: 2,
        requiresId: "plate-4a",
        x: 696,
        y: 249,
        w: 21,
        h: 21,
        linkedPlatformId: "l4-shift-top",
        holdDuration: 10.0,
      }),
      Object.freeze({
        id: "plate-4c",
        kind: "switch",
        sequenceOrder: 3,
        requiresId: "switch-4b",
        x: 540,
        y: 204,
        w: 21,
        h: 21,
        linkedPlatformId: "l4-shift-top",
        holdDuration: 12.0,
      }),
    ]),
    decorations: Object.freeze({
      trees: Object.freeze([]),
      bushes: Object.freeze([]),
      flowers: Object.freeze([]),
      mushrooms: Object.freeze([
        { x: 96, y: 480 },
        { x: 720, y: 480 },
      ]),
      signposts: Object.freeze([]),
      crates: Object.freeze([]),
      ruinPillars: Object.freeze([
        { x: 18, y: 480, h: 45 },
        { x: 762, y: 480, h: 45 },
      ]),
      tufts: Object.freeze([]),
    }),
  });

  // ------------------------------------------------------------------------
  // 4A. PROCEDURAL WEB AUDIO SYSTEM (Freely usable retro SFX & BGM)
  // ------------------------------------------------------------------------
  const AudioSystem = {
    ctx: null,
    muted: false,
    bgmInterval: null,
    bgmStep: 0,

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      if (!this.bgmInterval && !this.muted) {
        this.startMusic();
      }
    },

    playTone(freq, duration, type = "square", vol = 0.08, slideTo = null) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    },

    playJump() {
      this.playTone(260, 0.14, "square", 0.07, 520);
    },
    playClone() {
      this.playTone(440, 0.12, "triangle", 0.09, 660);
      setTimeout(() => this.playTone(660, 0.14, "triangle", 0.08, 880), 60);
    },
    playSwitch() {
      this.playTone(587, 0.1, "sine", 0.09, 880);
    },
    playHazard() {
      this.playTone(180, 0.22, "sawtooth", 0.09, 70);
    },
    playLevelComplete() {
      [523, 659, 784, 1046].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.16, "triangle", 0.09), i * 85);
      });
    },

    startMusic() {
      if (this.bgmInterval) return;
      const notes = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6];
      this.bgmInterval = setInterval(() => {
        if (this.muted || !this.ctx || engine.state === GameState.PAUSED) return;
        const f = notes[this.bgmStep % notes.length];
        this.playTone(f, 0.18, "sine", 0.025);
        this.bgmStep += 1;
      }, 320);
    },

    toggleMute() {
      this.muted = !this.muted;
      if (!this.muted) {
        this.unlock();
      }
    },
  };

  // ------------------------------------------------------------------------
  // 4. REUSABLE COLLISION SYSTEM & FUTURE PHASE PLACEHOLDERS
  // ------------------------------------------------------------------------
  const Collision = {
    rectsOverlap(a, b) {
      return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
      );
    },

    resolveHorizontal(entity, solids) {
      for (const solid of solids) {
        if (!this.rectsOverlap(entity, solid)) continue;
        if (entity.vx > 0) {
          entity.x = solid.x - entity.w;
          entity.vx = 0;
        } else if (entity.vx < 0) {
          entity.x = solid.x + solid.w;
          entity.vx = 0;
        }
      }
    },

    resolveVertical(entity, solids) {
      entity.onGround = false;
      for (const solid of solids) {
        if (!this.rectsOverlap(entity, solid)) continue;
        if (entity.vy >= 0) {
          entity.y = solid.y - entity.h;
          entity.vy = 0;
          entity.onGround = true;
        } else if (entity.vy < 0) {
          entity.y = solid.y + solid.h;
          entity.vy = 0;
        }
      }
    },
  };

  const MovementRecorder = {
    maxDuration: 4.0,
    frames: [],
    lastSequence: null,
    recording: false,
    recordStartTime: 0,
    startedNotified: false,
    completedNotified: false,

    startRecording(time) {
      this.frames.length = 0;
      this.recording = true;
      this.recordStartTime = time;
      this.startedNotified = true;
      this.completedNotified = false;
      showPopup("RECORDING STARTED (PRESS [C] TO STOP)", "#ff4d6d", 2.0);
    },

    stopAndCreateSequence() {
      this.recording = false;
      this.completedNotified = true;
      showPopup("RECORDING COMPLETED — CLONE ACTIVE!", "#6ee7b7", 1.8);
      return this.createReplaySequence();
    },

    recordFrame(player, time, jumpStarted) {
      if (!this.recording || !player) return;

      this.frames.push({
        t: time,
        x: player.x,
        y: player.y,
        vx: player.vx,
        vy: player.vy,
        facing: player.facing,
        onGround: player.onGround,
        jumping: !player.onGround && player.vy < 0,
        jumpStarted: Boolean(jumpStarted),
        animState: player.animState,
      });
    },

    createReplaySequence() {
      if (this.frames.length === 0) {
        return { duration: 0, frameCount: 0, frames: [] };
      }

      const startTime = this.frames[0].t;
      const normalized = this.frames.map((f) => ({
        t: Number((f.t - startTime).toFixed(4)),
        x: f.x,
        y: f.y,
        vx: f.vx,
        vy: f.vy,
        facing: f.facing,
        onGround: f.onGround,
        jumping: f.jumping,
        jumpStarted: f.jumpStarted,
        animState: f.animState,
      }));

      const duration = normalized[normalized.length - 1].t;
      this.lastSequence = {
        duration,
        frameCount: normalized.length,
        frames: normalized,
      };
      return this.lastSequence;
    },

    getBufferDuration() {
      if (this.frames.length < 2) return 0;
      return this.frames[this.frames.length - 1].t - this.frames[0].t;
    },

    reset() {
      this.frames.length = 0;
      this.recording = false;
      this.recordStartTime = 0;
      this.startedNotified = false;
      this.completedNotified = false;
    },
  };

  const AssetManager = {
    basePath: "./assets/",
    images: new Map(),
    audio: new Map(),
    ready: true,
    // Phase 03+: load sprite sheets, tilesets, and SFX from assets/.
  };

  const InputManager = {
    keys: new Set(),
    virtualKeys: {
      left: false,
      right: false,
      jump: false,
      clone: false,
    },
    jumpPressedThisFrame: false,
    _jumpWasDown: false,
    _pendingJump: false,
    clonePressedThisFrame: false,
    _cloneWasDown: false,
    _pendingClone: false,
    retryPressedThisFrame: false,
    _retryWasDown: false,
    pausePressedThisFrame: false,
    _pauseWasDown: false,
    init() {
      const blocked = new Set(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
      window.addEventListener("keydown", (e) => {
        if (blocked.has(e.code)) {
          e.preventDefault();
        }
        if (!this.keys.has(e.code)) {
          if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
            this._pendingJump = true;
          } else if (e.code === "KeyC" || (e.key && e.key.toLowerCase() === "c")) {
            this._pendingClone = true;
          }
        }
        this.keys.add(e.code);
      });
      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
      });
      window.addEventListener("blur", () => {
        this.keys.clear();
        this.virtualKeys.left = false;
        this.virtualKeys.right = false;
        this.virtualKeys.jump = false;
        this.virtualKeys.clone = false;
        this._jumpWasDown = false;
        this.jumpPressedThisFrame = false;
        this._cloneWasDown = false;
        this.clonePressedThisFrame = false;
        this._retryWasDown = false;
        this.retryPressedThisFrame = false;
      });

      const buttons = document.querySelectorAll(".touch-btn[data-control]");
      buttons.forEach((btn) => {
        const ctrl = btn.getAttribute("data-control");
        const setPressed = (pressed) => {
          AudioSystem.unlock();
          if (pressed && !this.virtualKeys[ctrl]) {
            if (ctrl === "jump") this._pendingJump = true;
            if (ctrl === "clone") this._pendingClone = true;
          }
          this.virtualKeys[ctrl] = pressed;
          btn.classList.toggle("active", pressed);
        };
        btn.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          btn.blur();
          setPressed(true);
        });
        btn.addEventListener("pointerup", () => {
          btn.blur();
          setPressed(false);
        });
        btn.addEventListener("pointerleave", () => setPressed(false));
        btn.addEventListener("pointercancel", () => setPressed(false));
      });
    },
    update() {
      const jumpDown = this.isJump();
      this.jumpPressedThisFrame = (jumpDown && !this._jumpWasDown) || this._pendingJump;
      this._jumpWasDown = jumpDown;
      this._pendingJump = false;

      const cloneDown = this.isClone();
      this.clonePressedThisFrame = (cloneDown && !this._cloneWasDown) || this._pendingClone;
      this._cloneWasDown = cloneDown;
      this._pendingClone = false;

      const retryDown = this.isRetry();
      this.retryPressedThisFrame = retryDown && !this._retryWasDown;
      this._retryWasDown = retryDown;

      const pauseDown = this.keys.has("Escape") || this.keys.has("KeyP");
      this.pausePressedThisFrame = pauseDown && !this._pauseWasDown;
      this._pauseWasDown = pauseDown;
    },
    isLeft() {
      return this.keys.has("ArrowLeft") || this.keys.has("KeyA") || this.virtualKeys.left;
    },
    isRight() {
      return this.keys.has("ArrowRight") || this.keys.has("KeyD") || this.virtualKeys.right;
    },
    isJump() {
      return this.keys.has("Space") || this.keys.has("ArrowUp") || this.keys.has("KeyW") || this.virtualKeys.jump;
    },
    isClone() {
      return this.keys.has("KeyC") || this.virtualKeys.clone;
    },
    isRetry() {
      return this.keys.has("KeyR");
    },
  };

  const PLAYER_CONFIG = Object.freeze({
    width: 24,
    height: 30,
    moveSpeed: 245,
    groundAccel: 2600,
    groundDecel: 3000,
    airAccel: 2000,
    airDecel: 1200,
    jumpVelocity: -680,
    gravity: 1400,
    maxFallSpeed: 640,
    coyoteTime: 0.12,
    jumpBufferTime: 0.14,
  });

  function createPlayer(spawn) {
    return {
      x: spawn.x,
      y: spawn.y - PLAYER_CONFIG.height,
      w: PLAYER_CONFIG.width,
      h: PLAYER_CONFIG.height,
      vx: 0,
      vy: 0,
      moveSpeed: PLAYER_CONFIG.moveSpeed,
      facing: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      animState: "idle",
      animTimer: 0,
    };
  }

  function setPlayerMoveSpeed(speed) {
    if (!WorldManager.player || typeof speed !== "number" || !Number.isFinite(speed)) {
      return;
    }
    WorldManager.player.moveSpeed = Math.max(60, Math.min(500, speed));
  }

  const WorldManager = {
    currentLevel: LEVEL_01,
    currentLevelNumber: 1,
    player: null,
    entities: [],
    clones: [],
    movingPlatformStates: [],
    disappearingPlatformStates: [],
    movingHazardStates: [],
    fallingHazardStates: [],
    interactableStates: new Map(),
    objectives: {
      recordedMovement: false,
      createdClone: false,
      activatedSwitch: false,
      usedShiftingPlatform: false,
      reachedExit: false,
    },
    levelTime: 0,
    timeRemaining: 0,
    timeExpired: false,
    completionTime: 0,
    score: 0,
    levelComplete: false,
    level2Unlocked: false,
    level3Unlocked: false,
    level4Unlocked: false,
    gameVictory: false,
    camera: { x: 0, y: 0 },
  };

  function initObjectives() {
    WorldManager.objectives = {
      recordedMovement: false,
      createdClone: false,
      activatedSwitch: false,
      usedShiftingPlatform: false,
      reachedExit: false,
    };
  }

  function initMovingPlatforms() {
    const moving = WorldManager.currentLevel.movingPlatforms || [];
    const shifting = WorldManager.currentLevel.shiftingPlatforms || [];
    WorldManager.movingPlatformStates = [
      ...moving.map((mp) => ({
        ...mp,
        x: mp.baseX,
        y: mp.baseY,
        dx: 0,
        dy: 0,
        phase: 0,
      })),
      ...shifting.map((sp) => ({
        ...sp,
        x: sp.baseX,
        y: sp.baseY,
        dx: 0,
        dy: 0,
      })),
    ];
  }

  function initHazards() {
    const mh = WorldManager.currentLevel.movingHazards || [];
    WorldManager.movingHazardStates = mh.map((h) => ({
      ...h,
      x: h.baseX,
      y: h.baseY,
      phase: 0,
    }));

    const fh = WorldManager.currentLevel.fallingHazards || [];
    WorldManager.fallingHazardStates = fh.map((h) => ({
      ...h,
      y: -h.h,
      timer: h.delay,
      warning: false,
      falling: false,
    }));
  }

  function initDisappearingPlatforms() {
    const list = WorldManager.currentLevel.disappearingPlatforms || [];
    WorldManager.disappearingPlatformStates = list.map((dp) => ({
      ...dp,
      timer: dp.phaseOffset || 0,
      solid: true,
      warning: false,
    }));
  }

  function spawnFxBurst(x, y, color, count = 8) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 40 + Math.random() * 70;
      engine.fxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 30,
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55,
        color,
      });
    }
  }

  function loadLevel(num) {
    engine.transitionAlpha = 0.85;
    WorldManager.currentLevelNumber = num;
    WorldManager.currentLevel =
      num === 4 ? LEVEL_04 : num === 3 ? LEVEL_03 : num === 2 ? LEVEL_02 : LEVEL_01;
    WorldManager.player = createPlayer(WorldManager.currentLevel.spawnHint);
    WorldManager.clones.length = 0;
    MovementRecorder.reset();
    initMovingPlatforms();
    initDisappearingPlatforms();
    initHazards();
    initInteractables();
    initObjectives();
    WorldManager.levelTime = 0;
    WorldManager.timeRemaining = WorldManager.currentLevel.timeLimit || 0;
    WorldManager.timeExpired = false;
    WorldManager.completionTime = 0;
    WorldManager.score = 0;
    WorldManager.levelComplete = false;
    WorldManager.level2Unlocked = num >= 2;
    WorldManager.level3Unlocked = num >= 3;
    WorldManager.level4Unlocked = num >= 4;
    WorldManager.gameVictory = false;
    engine.state = GameState.PLAYING;
  }

  function resetLevel() {
    loadLevel(WorldManager.currentLevelNumber);
  }

  function initInteractables() {
    WorldManager.interactableStates.clear();
    for (const item of WorldManager.currentLevel.interactables) {
      WorldManager.interactableStates.set(item.id, {
        active: false,
        activatedByClone: false,
        awarded: false,
        timer: 0,
        pulse: 0,
      });
    }
  }

  function getActiveSolids() {
    const solids = [
      ...WorldManager.currentLevel.platforms,
      ...WorldManager.movingPlatformStates,
      ...WorldManager.disappearingPlatformStates.filter((dp) => dp.solid),
    ];
    for (const plat of WorldManager.currentLevel.designatedPlatforms) {
      const linked = WorldManager.currentLevel.interactables.find((i) => i.linkedPlatformId === plat.id);
      const state = linked ? WorldManager.interactableStates.get(linked.id) : null;
      if (state && state.active) {
        solids.push(plat);
      }
    }
    return solids;
  }

  // ------------------------------------------------------------------------
  // 5. ENGINE STATE
  // ------------------------------------------------------------------------
  const engine = {
    canvas: null,
    ctx: null,
    state: GameState.BOOT,
    running: false,
    rafId: null,
    lastTimestamp: 0,
    accumulator: 0,
    elapsedTime: 0,
    frameCount: 0,
    fps: 60,
    fpsTimer: 0,
    fpsFrames: 0,
    clouds: [],
    birds: [],
    particles: [],
    fxParticles: [],
    transitionAlpha: 0,
    popupText: "",
    popupColor: "#fde68a",
    popupTimer: 0,
  };

  function showPopup(text, color = "#fde68a", duration = 1.6) {
    engine.popupText = text;
    engine.popupColor = color;
    engine.popupTimer = duration;
  }

  // ------------------------------------------------------------------------
  // 6. PIXEL DRAWING PRIMITIVES
  // ------------------------------------------------------------------------
  function snap(value) {
    return Math.round(value / PX) * PX;
  }

  function pxRect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function drawPixelText(ctx, text, x, y, size, color, shadowColor = "#1b2838", align = "center") {
    ctx.save();
    ctx.font = `800 ${size}px "Consolas", "Courier New", monospace`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    const sx = Math.round(x);
    const sy = Math.round(y);
    ctx.fillStyle = shadowColor;
    ctx.fillText(text, sx + 2, sy + 2);
    ctx.fillText(text, sx - 1, sy);
    ctx.fillText(text, sx + 1, sy);
    ctx.fillText(text, sx, sy - 1);
    ctx.fillText(text, sx, sy + 1);
    ctx.fillStyle = color;
    ctx.fillText(text, sx, sy);
    ctx.restore();
  }

  // ------------------------------------------------------------------------
  // 7. INITIALIZATION HELPERS
  // ------------------------------------------------------------------------
  function initCanvas() {
    const canvas = document.getElementById("gameCanvas");
    if (!canvas) {
      throw new Error("Required canvas element #gameCanvas was not found.");
    }

    canvas.width = CONFIG.canvasWidth;
    canvas.height = CONFIG.canvasHeight;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      throw new Error("Unable to initialize 2D rendering context.");
    }

    ctx.imageSmoothingEnabled = false;
    engine.canvas = canvas;
    engine.ctx = ctx;
  }

  function initClouds() {
    engine.clouds = [
      { x: 60, y: 69, scale: 1.0, speed: 6, variant: 0 },
      { x: 246, y: 120, scale: 0.75, speed: 4.5, variant: 1 },
      { x: 540, y: 105, scale: 0.85, speed: 5.2, variant: 0 },
      { x: 750, y: 144, scale: 1.0, speed: 6.5, variant: 1 },
      { x: 900, y: 54, scale: 0.75, speed: 4, variant: 0 },
    ];
  }

  function initBirds() {
    engine.birds = [
      { x: 180, y: 162, speed: 18, phase: 0 },
      { x: 204, y: 153, speed: 18, phase: 1.1 },
      { x: 720, y: 189, speed: 14, phase: 2.4 },
    ];
  }

  function createAmbientParticle(randomY = true) {
    return {
      x: snap(Math.random() * CONFIG.canvasWidth),
      y: randomY ? Math.random() * (CONFIG.canvasHeight - 60) : CONFIG.canvasHeight - 54,
      size: Math.random() > 0.45 ? PX : PX * 2,
      speedY: 7 + Math.random() * 12,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 9 + Math.random() * 12,
      tint: Math.random() > 0.4 ? "rgba(255, 250, 196, 0.72)" : "rgba(174, 240, 255, 0.65)",
    };
  }

  function initAmbientParticles() {
    engine.particles = Array.from(
      { length: CONFIG.ambientParticleCount },
      () => createAmbientParticle(true)
    );
  }

  // ------------------------------------------------------------------------
  // 8. UPDATE PIPELINE (Environment + Phase 04 Responsive Player Movement)
  // ------------------------------------------------------------------------
  function moveToward(current, target, maxDelta) {
    if (Math.abs(target - current) <= maxDelta) {
      return target;
    }
    return current + Math.sign(target - current) * maxDelta;
  }

  function updatePlayer(dt) {
    const player = WorldManager.player;
    if (!player) return;

    const moveDir = (InputManager.isRight() ? 1 : 0) - (InputManager.isLeft() ? 1 : 0);
    if (moveDir !== 0) {
      player.facing = moveDir;
    }

    // Smooth horizontal acceleration & deceleration (ground vs air)
    const targetVx = moveDir * player.moveSpeed;
    const accel = player.onGround
      ? (moveDir !== 0 ? PLAYER_CONFIG.groundAccel : PLAYER_CONFIG.groundDecel)
      : (moveDir !== 0 ? PLAYER_CONFIG.airAccel : PLAYER_CONFIG.airDecel);
    player.vx = moveToward(player.vx, targetVx, accel * dt);

    // Coyote time & jump buffering timers
    if (player.onGround) {
      player.coyoteTimer = PLAYER_CONFIG.coyoteTime;
    } else {
      player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
    }

    if (InputManager.jumpPressedThisFrame) {
      player.jumpBufferTimer = PLAYER_CONFIG.jumpBufferTime;
    } else {
      player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - dt);
    }

    // Execute jump if buffered and within coyote window
    let jumpStarted = false;
    if (player.jumpBufferTimer > 0 && player.coyoteTimer > 0) {
      player.vy = PLAYER_CONFIG.jumpVelocity;
      player.onGround = false;
      player.coyoteTimer = 0;
      player.jumpBufferTimer = 0;
      jumpStarted = true;
      AudioSystem.playJump();
      spawnFxBurst(player.x + player.w * 0.5, player.y + player.h, "#bae6fd", 6);
    }

    // Variable jump height when jump key is released early
    if (!InputManager.isJump() && player.vy < -220) {
      player.vy *= 0.85;
    }

    // Apply gravity
    player.vy = Math.min(player.vy + PLAYER_CONFIG.gravity * dt, PLAYER_CONFIG.maxFallSpeed);

    const solids = getActiveSolids();

    // Horizontal movement, solid collision & playable boundary clamping
    player.x += player.vx * dt;
    Collision.resolveHorizontal(player, solids);
    if (player.x < 0) {
      player.x = 0;
      player.vx = 0;
    } else if (player.x + player.w > CONFIG.canvasWidth) {
      player.x = CONFIG.canvasWidth - player.w;
      player.vx = 0;
    }

    // Vertical movement, solid ground/platform detection & top sky clamping
    player.y += player.vy * dt;
    Collision.resolveVertical(player, solids);
    if (player.y < 0) {
      player.y = 0;
      if (player.vy < 0) {
        player.vy = 0;
      }
    }

    // Check hazards (static spikes, moving obstacles, falling hazards)
    const allHazards = [
      ...(WorldManager.currentLevel.hazards || []),
      ...WorldManager.movingHazardStates,
      ...WorldManager.fallingHazardStates.filter((h) => h.falling),
    ];
    for (const haz of allHazards) {
      if (Collision.rectsOverlap(player, haz)) {
        player.x = WorldManager.currentLevel.spawnHint.x;
        player.y = WorldManager.currentLevel.spawnHint.y - player.h;
        player.vx = 0;
        player.vy = 0;
        player.coyoteTimer = 0;
        player.jumpBufferTimer = 0;
        WorldManager.score = Math.max(0, WorldManager.score - 150);
        MovementRecorder.reset();
        AudioSystem.playHazard();
        break;
      }
    }

    // Respawn at spawn point if player falls into a water gap
    if (player.y > CONFIG.canvasHeight + 40) {
      player.x = WorldManager.currentLevel.spawnHint.x;
      player.y = WorldManager.currentLevel.spawnHint.y - player.h;
      player.vx = 0;
      player.vy = 0;
      player.coyoteTimer = 0;
      player.jumpBufferTimer = 0;
      MovementRecorder.reset();
    }

    // Animation state selection
    if (!player.onGround) {
      player.animState = "jump";
    } else if (Math.abs(player.vx) > 12) {
      player.animState = "walk";
    } else {
      player.animState = "idle";
    }
    player.animTimer += dt;

    // Record frame if actively recording
    MovementRecorder.recordFrame(player, engine.elapsedTime, jumpStarted);

    // Toggle recording on C press, or auto-finish after 4.0s to spawn clone at exact start
    const recFull = MovementRecorder.recording && MovementRecorder.getBufferDuration() >= MovementRecorder.maxDuration;
    if (InputManager.clonePressedThisFrame && WorldManager.clones.length === 0) {
      if (!MovementRecorder.recording) {
        MovementRecorder.startRecording(engine.elapsedTime);
      } else {
        spawnCloneFromRecording();
      }
    } else if (recFull && WorldManager.clones.length === 0) {
      spawnCloneFromRecording();
    }
  }

  function spawnCloneFromRecording() {
    const sequence = MovementRecorder.stopAndCreateSequence();
    if (sequence.frameCount >= 1) {
      if (sequence.duration < 0.25) {
        sequence.duration = 0.25;
      }
      AudioSystem.playClone();
      const first = sequence.frames[0];
      spawnFxBurst(first.x + PLAYER_CONFIG.width * 0.5, first.y + PLAYER_CONFIG.height * 0.5, "#38bdf8", 12);
      WorldManager.clones.length = 0;
      WorldManager.clones.push({
        x: first.x,
        y: first.y,
        w: PLAYER_CONFIG.width,
        h: PLAYER_CONFIG.height,
        vx: first.vx,
        vy: first.vy,
        facing: first.facing,
        onGround: first.onGround,
        animState: first.animState,
        animTimer: 0,
        landingTimer: 0,
        elapsed: 0,
        frameIndex: 0,
        sequence,
      });
    } else {
      showPopup("NO FRAMES RECORDED", "#ff4d6d", 1.5);
    }
  }

  function updateClones(dt) {
    if (WorldManager.clones.length === 0) return;

    const clone = WorldManager.clones[0];
    clone.elapsed += dt;
    clone.animTimer = clone.elapsed;
    if (clone.landingTimer > 0) {
      clone.landingTimer = Math.max(0, clone.landingTimer - dt);
    }

    if (clone.elapsed >= clone.sequence.duration) {
      WorldManager.clones.length = 0;
      return;
    }

    const frames = clone.sequence.frames;
    while (
      clone.frameIndex + 1 < frames.length &&
      frames[clone.frameIndex + 1].t <= clone.elapsed
    ) {
      clone.frameIndex += 1;
    }

    const frameA = frames[clone.frameIndex];
    const frameB = frames[clone.frameIndex + 1];
    const prevOnGround = clone.onGround;

    if (frameB && frameB.t > frameA.t) {
      const alpha = Math.min(1, Math.max(0, (clone.elapsed - frameA.t) / (frameB.t - frameA.t)));
      clone.x = frameA.x + (frameB.x - frameA.x) * alpha;
      clone.y = frameA.y + (frameB.y - frameA.y) * alpha;
      clone.vx = frameA.vx + (frameB.vx - frameA.vx) * alpha;
      clone.vy = frameA.vy + (frameB.vy - frameA.vy) * alpha;
    } else {
      clone.x = frameA.x;
      clone.y = frameA.y;
      clone.vx = frameA.vx;
      clone.vy = frameA.vy;
    }

    clone.facing = frameA.facing;
    clone.onGround = frameA.onGround;
    if (!prevOnGround && clone.onGround) {
      clone.landingTimer = 0.09;
    }

    if (!clone.onGround) {
      clone.animState = clone.vy < 0 ? "jump" : "fall";
    } else if (clone.landingTimer > 0) {
      clone.animState = "land";
    } else if (Math.abs(clone.vx) > 12) {
      clone.animState = "walk";
    } else {
      clone.animState = "idle";
    }
  }

  function updateMovingPlatforms(dt) {
    const player = WorldManager.player;
    const clone = WorldManager.clones[0] || null;
    const riders = [player, clone].filter(Boolean);

    for (const mp of WorldManager.movingPlatformStates) {
      const prevX = mp.x;
      const prevY = mp.y;

      if (mp.kind === "shifting") {
        const state = WorldManager.interactableStates.get(mp.linkedInteractableId);
        const active = Boolean(state && state.active);
        const goalX = active ? mp.targetX : mp.baseX;
        const goalY = active ? mp.targetY : mp.baseY;
        mp.x = moveToward(mp.x, goalX, mp.speed * dt);
        mp.y = moveToward(mp.y, goalY, mp.speed * dt);
      } else {
        mp.phase += (mp.speed / Math.max(1, mp.range)) * dt * Math.PI;
        const offset = (0.5 - 0.5 * Math.cos(mp.phase)) * mp.range;
        mp.x = mp.axis === "x" ? mp.baseX + offset : mp.baseX;
        mp.y = mp.axis === "y" ? mp.baseY + offset : mp.baseY;
      }

      mp.dx = mp.x - prevX;
      mp.dy = mp.y - prevY;

      for (const rider of riders) {
        const standingOn =
          rider.onGround &&
          rider.x + rider.w > prevX &&
          rider.x < prevX + mp.w &&
          Math.abs(rider.y + rider.h - prevY) <= 5;
        if (standingOn) {
          rider.x += mp.dx;
          rider.y += mp.dy;
          if (rider === player && mp.kind === "shifting") {
            WorldManager.objectives.usedShiftingPlatform = true;
          }
        } else if (rider === player && Collision.rectsOverlap(rider, mp)) {
          // Push player cleanly out if a moving/shifting platform sweeps into them
          if (mp.dy < 0 && rider.y + rider.h <= prevY + 8) {
            rider.y = mp.y - rider.h;
            rider.vy = 0;
            rider.onGround = true;
          } else if (mp.dx > 0) {
            rider.x = mp.x + mp.w;
          } else if (mp.dx < 0) {
            rider.x = mp.x - rider.w;
          }
        }
      }
    }
  }

  function updateInteractables(dt) {
    const player = WorldManager.player;
    const clone = WorldManager.clones[0] || null;
    const lvl = WorldManager.currentLevel;

    for (const item of lvl.interactables) {
      const state = WorldManager.interactableStates.get(item.id);
      if (!state) continue;

      const touchBox = { x: item.x - 4, y: item.y - 6, w: item.w + 8, h: item.h + 8 };
      const playerTouch = player ? Collision.rectsOverlap(player, touchBox) : false;
      const cloneTouch = clone ? Collision.rectsOverlap(clone, touchBox) : false;

      // Enforce sequence requirement if item depends on a prior switch/plate
      const reqState = item.requiresId ? WorldManager.interactableStates.get(item.requiresId) : null;
      const prereqMet = !item.requiresId || Boolean(reqState && reqState.active);

      if (item.kind === "pressure_plate") {
        const wasActive = state.active;
        const touching = prereqMet && (playerTouch || cloneTouch);
        if (touching) {
          state.active = true;
          state.activatedByClone = cloneTouch;
          state.timer = WorldManager.currentLevelNumber === 2 ? 5.0 : WorldManager.currentLevelNumber === 1 ? 2.5 : 0;
          if (!wasActive) state.pulse = 1.0;
        } else if (state.timer > 0) {
          state.timer = Math.max(0, state.timer - dt);
          state.active = state.timer > 0;
        } else {
          state.active = false;
          state.activatedByClone = false;
        }
      } else if (item.kind === "switch") {
        if (prereqMet && (playerTouch || cloneTouch)) {
          if (!state.active) {
            state.pulse = 1.0;
          }
          state.active = true;
          state.activatedByClone = cloneTouch;
          state.timer = item.holdDuration || 4.0;
        } else if (state.timer > 0) {
          state.timer = Math.max(0, state.timer - dt);
          if (state.timer === 0) {
            state.active = false;
            state.activatedByClone = false;
          }
        }
      }

      if (state.active && !state.awarded) {
        state.awarded = true;
        WorldManager.score += item.sequenceOrder === 2 ? 500 : 250;
        AudioSystem.playSwitch();
      }

      if (state.pulse > 0) {
        state.pulse = Math.max(0, state.pulse - dt * 2.5);
      }
    }

    // Check Exit Door completion
    const obj = WorldManager.objectives;
    if (MovementRecorder.getBufferDuration() >= 0.4) {
      obj.recordedMovement = true;
    }
    if (WorldManager.clones.length > 0) {
      obj.createdClone = true;
    }
    const anySwitchActive = Array.from(WorldManager.interactableStates.values()).some((s) => s.active);
    if (anySwitchActive) {
      obj.activatedSwitch = true;
    }

    const needsShift = WorldManager.currentLevelNumber === 2;
    const isLevel3 = WorldManager.currentLevelNumber === 3;
    const isLevel4 = WorldManager.currentLevelNumber === 4;
    const s3b = isLevel3 ? WorldManager.interactableStates.get("switch-3b") : null;
    const p4c = isLevel4 ? WorldManager.interactableStates.get("plate-4c") : null;
    const seqOk = (!isLevel3 || Boolean(s3b && s3b.active)) && (!isLevel4 || Boolean(p4c && p4c.active));

    const exitTouch =
      (player && Collision.rectsOverlap(player, lvl.exitDoor)) ||
      (WorldManager.clones[0] && Collision.rectsOverlap(WorldManager.clones[0], lvl.exitDoor));
    if (
      !WorldManager.levelComplete &&
      !WorldManager.timeExpired &&
      lvl.exitDoor &&
      obj.recordedMovement &&
      obj.createdClone &&
      obj.activatedSwitch &&
      seqOk &&
      (!needsShift || obj.usedShiftingPlatform) &&
      exitTouch
    ) {
      obj.reachedExit = true;
      WorldManager.levelComplete = true;
      WorldManager.completionTime = WorldManager.levelTime;
      const timeBonus = WorldManager.currentLevel.timeLimit
        ? Math.round(WorldManager.timeRemaining * 15)
        : Math.max(0, Math.round(500 - WorldManager.completionTime * 10));
      WorldManager.score = Math.max(100, WorldManager.score + 1000 + timeBonus);
      AudioSystem.playLevelComplete();
      if (WorldManager.currentLevelNumber === 4) {
        WorldManager.gameVictory = true;
        engine.state = GameState.VICTORY;
      } else {
        engine.state = GameState.LEVEL_COMPLETE;
      }
    }
  }

  function updateDisappearingPlatforms(dt) {
    for (const dp of WorldManager.disappearingPlatformStates) {
      dp.timer = (dp.timer + dt) % dp.cycleDuration;
      dp.solid = dp.timer < dp.activeDuration;
      dp.warning = dp.solid && dp.timer >= dp.activeDuration - 0.7;
    }
  }

  function updateDynamicHazards(dt) {
    for (const mh of WorldManager.movingHazardStates) {
      mh.phase += (mh.speed / Math.max(1, mh.range)) * dt * Math.PI;
      const offset = (0.5 - 0.5 * Math.cos(mh.phase)) * mh.range;
      mh.x = mh.axis === "x" ? mh.baseX + offset : mh.baseX;
      mh.y = mh.axis === "y" ? mh.baseY + offset : mh.baseY;
    }

    for (const fh of WorldManager.fallingHazardStates) {
      if (fh.falling) {
        fh.y += fh.speed * dt;
        if (fh.y > CONFIG.canvasHeight) {
          fh.y = -fh.h;
          fh.falling = false;
          fh.warning = false;
          fh.timer = 2.0;
        }
      } else {
        fh.timer -= dt;
        fh.warning = fh.timer <= 1.0 && fh.timer > 0;
        if (fh.timer <= 0) {
          fh.falling = true;
          fh.warning = false;
          fh.y = 0;
        }
      }
    }
  }

  function update(dt) {
    engine.elapsedTime += dt;
    if (engine.transitionAlpha > 0) {
      engine.transitionAlpha = Math.max(0, engine.transitionAlpha - dt * 2.2);
    }
    if (engine.popupTimer > 0) {
      engine.popupTimer = Math.max(0, engine.popupTimer - dt);
    }
    for (let i = engine.fxParticles.length - 1; i >= 0; i -= 1) {
      const fp = engine.fxParticles[i];
      fp.x += fp.vx * dt;
      fp.y += fp.vy * dt;
      fp.vy += 260 * dt;
      fp.life -= dt;
      if (fp.life <= 0) engine.fxParticles.splice(i, 1);
    }
    InputManager.update();

    if (InputManager.pausePressedThisFrame) {
      if (engine.state === GameState.PLAYING) {
        engine.state = GameState.PAUSED;
        return;
      } else if (engine.state === GameState.PAUSED) {
        engine.state = GameState.PLAYING;
      }
    }

    if (engine.state !== GameState.PLAYING) {
      if (InputManager.retryPressedThisFrame && (engine.state === GameState.LEVEL_COMPLETE || engine.state === GameState.GAME_OVER)) {
        resetLevel();
      }
      return;
    }

    if (!WorldManager.levelComplete && !WorldManager.timeExpired) {
      WorldManager.levelTime += dt;
      if (WorldManager.currentLevel.timeLimit) {
        WorldManager.timeRemaining = Math.max(0, WorldManager.timeRemaining - dt);
        if (WorldManager.timeRemaining === 0) {
          WorldManager.timeExpired = true;
        }
      }
    }

    if (InputManager.retryPressedThisFrame) {
      resetLevel();
    }

    updateMovingPlatforms(dt);
    updateDisappearingPlatforms(dt);
    updateDynamicHazards(dt);

    for (const c of engine.clouds) {
      c.x += c.speed * dt;
      if (c.x > CONFIG.canvasWidth + 96) {
        c.x = -120;
      }
    }

    for (const b of engine.birds) {
      b.x += b.speed * dt;
      if (b.x > CONFIG.canvasWidth + 30) {
        b.x = -30;
      }
    }

    for (let i = 0; i < engine.particles.length; i += 1) {
      const p = engine.particles[i];
      p.y -= p.speedY * dt;
      if (p.y < 18) {
        engine.particles[i] = createAmbientParticle(false);
      }
    }

    updatePlayer(dt);
    updateClones(dt);
    updateInteractables(dt);
  }

  // ------------------------------------------------------------------------
  // 9. SKY & PARALLAX SCENERY RENDERERS
  // ------------------------------------------------------------------------
  function renderSky(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;
    const theme = WorldManager.currentLevel.theme;
    const bands =
      theme === "celestial"
        ? ["#0a041a", "#140b36", "#211554", "#312075", "#432d96", "#573bb8", "#6d4ad9"]
        : theme === "abyss"
          ? ["#050811", "#090e1d", "#0f172a", "#172036", "#1e293b", "#27344d", "#334155"]
          : theme === "twilight"
            ? ["#2a1447", "#482163", "#733273", "#a8466a", "#d66b51", "#f09c56", "#fcc977"]
            : palette.skyBands;
    const bandHeights = [72, 72, 78, 84, 78, 78, h - 462];

    let curY = 0;
    for (let i = 0; i < bands.length; i += 1) {
      pxRect(ctx, 0, curY, w, bandHeights[i], bands[i]);
      // Subtle pixel checkerboard dither seam between sky bands
      if (i < bands.length - 1) {
        const seamY = curY + bandHeights[i] - PX;
        ctx.fillStyle = bands[i + 1];
        for (let x = 0; x < w; x += PX * 4) {
          ctx.fillRect(x, seamY, PX * 2, PX);
        }
      }
      curY += bandHeights[i];
    }

    // Pixel-stepped sun in upper right sky
    const sunX = 834;
    const sunY = 93;
    const pulse = Math.sin(engine.elapsedTime * 2) > 0.2 ? PX : 0;

    // Outer glow halo (stepped square pixel rings)
    pxRect(ctx, sunX - 36 - pulse, sunY - 36 - pulse, 72 + pulse * 2, 72 + pulse * 2, "rgba(255, 240, 150, 0.22)");
    pxRect(ctx, sunX - 27, sunY - 27, 54, 54, palette.sunHalo);

    // Sun body (pixel circle)
    pxRect(ctx, sunX - 18, sunY - 24, 36, 48, palette.sunMid);
    pxRect(ctx, sunX - 24, sunY - 18, 48, 36, palette.sunMid);
    pxRect(ctx, sunX - 12, sunY - 18, 24, 36, palette.sunCore);
    pxRect(ctx, sunX - 18, sunY - 12, 36, 24, palette.sunCore);
    // Highlight glint
    pxRect(ctx, sunX - 12, sunY - 12, 9, 6, "#ffffff");
  }

  function renderPixelCloud(ctx, cloud) {
    const { palette } = CONFIG;
    const u = Math.max(PX, Math.round(PX * cloud.scale));
    const cx = snap(cloud.x);
    const cy = snap(cloud.y);

    if (cloud.variant === 0) {
      pxRect(ctx, cx + u * 4, cy, u * 10, u * 3, palette.cloudLight);
      pxRect(ctx, cx + u * 14, cy + u * 2, u * 8, u * 3, palette.cloudLight);
      pxRect(ctx, cx, cy + u * 3, u * 26, u * 4, palette.cloudLight);
      pxRect(ctx, cx + u * 2, cy + u * 6, u * 22, u * 2, palette.cloudMid);
      pxRect(ctx, cx + u * 3, cy + u * 7, u * 20, u * 1, palette.cloudShade);
    } else {
      pxRect(ctx, cx + u * 3, cy, u * 7, u * 3, palette.cloudLight);
      pxRect(ctx, cx, cy + u * 2, u * 16, u * 4, palette.cloudLight);
      pxRect(ctx, cx + u * 1, cy + u * 5, u * 14, u * 2, palette.cloudMid);
      pxRect(ctx, cx + u * 2, cy + u * 6, u * 12, u * 1, palette.cloudShade);
    }
  }

  function renderClouds(ctx) {
    for (const c of engine.clouds) {
      renderPixelCloud(ctx, c);
    }
  }

  function renderBirds(ctx) {
    for (const b of engine.birds) {
      const bx = snap(b.x);
      const by = snap(b.y + Math.sin(engine.elapsedTime * 3 + b.phase) * 3);
      const flap = Math.sin(engine.elapsedTime * 8 + b.phase) > 0;
      const wingY = flap ? by - PX : by + PX;
      const col = "#2a4a6b";
      pxRect(ctx, bx, by, PX, PX, col);
      pxRect(ctx, bx - PX * 2, wingY, PX * 2, PX, col);
      pxRect(ctx, bx + PX, wingY, PX * 2, PX, col);
    }
  }

  function renderMountainPeak(ctx, centerX, baseY, halfWidth, height) {
    const { palette } = CONFIG;
    for (let row = 0; row < height; row += PX * 2) {
      const ratio = 1 - row / height;
      const span = Math.max(PX * 2, snap(halfWidth * ratio));
      const y = baseY - row - PX * 2;
      pxRect(ctx, centerX - span, y, span * 2, PX * 2, palette.mountainFar);
      // Sunlit right-facing slope toward sun
      pxRect(ctx, centerX, y, span, PX * 2, palette.mountainLight);
      if (row > height * 0.68) {
        pxRect(ctx, centerX - span, y, span * 2, PX * 2, palette.mountainSnow);
      } else if (row > height * 0.6 && (row / (PX * 2)) % 2 === 0) {
        pxRect(ctx, centerX - span + PX, y, span * 2 - PX * 2, PX * 2, palette.mountainSnow);
      }
    }
  }

  function renderBackgroundScenery(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;

    // Layer 1: Distant snow-capped peaks
    renderMountainPeak(ctx, 132, 480, 144, 198);
    renderMountainPeak(ctx, 348, 480, 132, 162);
    renderMountainPeak(ctx, 564, 480, 168, 222);
    renderMountainPeak(ctx, 792, 480, 150, 186);

    // Layer 2: Soft rolling midground hills
    const hills = [
      { x: -30, w: 300, top: 396 },
      { x: 210, w: 288, top: 378 },
      { x: 456, w: 312, top: 390 },
      { x: 702, w: 288, top: 384 },
    ];
    for (const hill of hills) {
      const steps = 6;
      const bandH = Math.ceil((h - hill.top) / steps / PX) * PX;
      for (let s = 0; s < steps; s += 1) {
        const inset = s === 0 ? 48 : s === 1 ? 24 : s === 2 ? 9 : 0;
        const y = hill.top + s * 12;
        pxRect(ctx, hill.x + inset, y, hill.w - inset * 2, bandH, s === 0 ? palette.hillLight : palette.hillMid);
      }
      pxRect(ctx, hill.x, hill.top + 48, hill.w, h - (hill.top + 48), palette.hillShade);
    }

    // Layer 3: Distant horizon treeline silhouette above ground level
    for (let x = 0; x < w; x += 24) {
      const treeH = 24 + ((x * 13) % 30);
      const topY = 480 - treeH;
      pxRect(ctx, x, topY + 6, 21, treeH - 6, palette.treelineFar);
      pxRect(ctx, x + 3, topY, 15, 9, palette.treelineLight);
      pxRect(ctx, x + 6, topY - 3, 9, 6, palette.treelineLight);
    }
  }

  // ------------------------------------------------------------------------
  // 10. WATER & PLATFORM RENDERERS
  // ------------------------------------------------------------------------
  function renderHazards(ctx) {
    const hazards = WorldManager.currentLevel.hazards || [];
    const pulse = Math.sin(engine.elapsedTime * 8) > 0;
    for (const haz of hazards) {
      pxRect(ctx, haz.x, haz.y, haz.w, haz.h, "#4c0519");
      pxRect(ctx, haz.x, haz.y + PX, haz.w, haz.h - PX, pulse ? "#e11d48" : "#be123c");
      for (let sx = haz.x; sx < haz.x + haz.w - PX; sx += PX * 4) {
        pxRect(ctx, sx + PX, haz.y - PX, PX * 2, PX, "#fda4af");
      }
    }

    // Moving hazards + warning indicator
    for (const mh of WorldManager.movingHazardStates) {
      pxRect(ctx, mh.x, mh.y, mh.w, mh.h, "#4c0519");
      pxRect(ctx, mh.x + PX, mh.y + PX, mh.w - PX * 2, mh.h - PX * 2, pulse ? "#ff4d6d" : "#e11d48");
      pxRect(ctx, mh.x + PX * 2, mh.y + PX * 2, PX * 3, PX * 3, "#fda4af");
      drawPixelText(ctx, "!", mh.x + mh.w * 0.5, mh.y - 10, 11, "#ff4d6d", "#0f172a");
    }

    // Falling hazards + top-lane warning indicator
    for (const fh of WorldManager.fallingHazardStates) {
      if (fh.warning) {
        drawPixelText(ctx, "!", fh.x + fh.w * 0.5, 48, 14, pulse ? "#ff4d6d" : "#fde68a", "#0f172a");
      }
      if (fh.falling) {
        pxRect(ctx, fh.x, fh.y, fh.w, fh.h, "#4c0519");
        pxRect(ctx, fh.x + PX, fh.y + PX, fh.w - PX * 2, fh.h - PX * 2, "#ff4d6d");
        pxRect(ctx, fh.x + PX * 2, fh.y + fh.h - PX * 2, PX * 2, PX * 2, "#fda4af");
      }
    }
  }

  function renderWaterBasins(ctx) {
    const { palette } = CONFIG;
    const waveShift = Math.floor(engine.elapsedTime * 3) % 2;

    for (const basin of WorldManager.currentLevel.waterBasins) {
      const { x, y, w, h } = basin;
      pxRect(ctx, x, y + 6, w, h - 6, palette.waterMid);
      pxRect(ctx, x, y + 18, w, h - 18, palette.waterDeep);
      pxRect(ctx, x, y, w, 9, palette.waterTop);

      // Animated pixel foam crest
      for (let fx = 0; fx < w; fx += PX * 4) {
        const crestOffset = ((fx / (PX * 4) + waveShift) % 2) * PX;
        pxRect(ctx, x + fx, y + crestOffset, PX * 3, PX, palette.waterFoam);
      }

      // Subtle underwater shimmer dashes
      const glintX = x + ((Math.floor(engine.elapsedTime * 12) + x) % (w - 12));
      pxRect(ctx, snap(glintX), y + 15, 9, PX, "rgba(184, 251, 255, 0.55)");
    }
  }

  function renderGrassCap(ctx, x, y, w) {
    const { palette } = CONFIG;
    // Top crisp dark outline
    pxRect(ctx, x, y, w, PX, palette.outlineDark);
    // Sunlit top grass strip
    pxRect(ctx, x, y + PX, w, PX, palette.grassHighlight);
    // Main lush turf
    pxRect(ctx, x, y + PX * 2, w, PX * 2, palette.grassMain);
    // Lower shaded edge
    pxRect(ctx, x, y + PX * 4, w, PX, palette.grassMid);

    // Jagged overhanging turf blades for classic pixel-art feel
    for (let bx = 0; bx < w; bx += PX * 4) {
      const drop = ((bx + x) / (PX * 4)) % 3 === 0 ? PX * 2 : PX;
      pxRect(ctx, x + bx, y + PX * 4, PX * 2, drop, palette.grassMain);
      pxRect(ctx, x + bx, y + PX * 4 + drop, PX * 2, PX, palette.grassShade);
    }
  }

  function renderGroundPlatform(ctx, plat) {
    const { palette } = CONFIG;
    const { x, y, w, h } = plat;

    // Dark outline sides
    pxRect(ctx, x, y, w, h, palette.outlineDark);

    // Earth body interior
    const innerX = x === 0 ? 0 : x + PX;
    const innerW = w - (x === 0 ? 0 : PX) - (x + w === CONFIG.canvasWidth ? 0 : PX);
    pxRect(ctx, innerX, y + PX * 3, innerW, h - PX * 3, palette.dirtMain);

    // Soil stratification & pixel pebbles
    for (let ry = y + 18; ry < y + h; ry += 15) {
      for (let rx = innerX + 6; rx < innerX + innerW - 12; rx += 27) {
        const alt = ((rx + ry) / 3) % 2 === 0;
        pxRect(ctx, rx, ry, 12, 6, alt ? palette.dirtDark : palette.dirtLight);
        pxRect(ctx, rx + 3, ry + 6, 6, 3, palette.dirtDeep);
      }
    }

    // Bottom deep dirt tone
    pxRect(ctx, innerX, y + h - 9, innerW, 9, palette.dirtDeep);

    // Side beveled shading near water gaps
    if (x > 0) {
      pxRect(ctx, x + PX, y + 12, PX, h - 12, palette.dirtDark);
    }
    if (x + w < CONFIG.canvasWidth) {
      pxRect(ctx, x + w - PX * 2, y + 12, PX, h - 12, palette.dirtDark);
    }

    // Vibrant grass cap on top
    renderGrassCap(ctx, x, y, w);
  }

  function renderHangingVines(ctx, plat) {
    if (!plat.vines) return;
    const { palette } = CONFIG;
    const sway = Math.round(Math.sin(engine.elapsedTime * 1.8 + plat.x * 0.03));

    for (let i = 0; i < plat.vines.length; i += 1) {
      const vx = plat.x + plat.vines[i];
      const len = i % 2 === 0 ? 30 : 21;
      for (let vy = 0; vy < len; vy += PX) {
        const shift = vy > 12 ? sway * PX : 0;
        pxRect(ctx, vx + shift, plat.y + plat.h + vy, PX, PX, vy % 6 === 0 ? palette.vineLight : palette.vineDark);
      }
      pxRect(ctx, vx + sway * PX - PX, plat.y + plat.h + len - PX * 2, PX, PX, palette.vineLight);
    }
  }

  function renderFloatingPlatform(ctx, plat) {
    const { palette } = CONFIG;
    const { x, y, w, h } = plat;

    // Hanging vines behind underside
    renderHangingVines(ctx, plat);

    // Outer pixel silhouette (tapered rocky sky-island bottom)
    pxRect(ctx, x, y, w, h - PX, palette.outlineDark);
    pxRect(ctx, x + PX * 3, y + h - PX, w - PX * 6, PX * 2, palette.outlineDark);
    pxRect(ctx, x + PX * 7, y + h + PX, w - PX * 14, PX * 2, palette.outlineDark);

    // Earth & rock core
    pxRect(ctx, x + PX, y + PX * 3, w - PX * 2, h - PX * 4, palette.dirtMain);
    pxRect(ctx, x + PX * 4, y + h - PX * 2, w - PX * 8, PX * 2, palette.rockMain);
    pxRect(ctx, x + PX * 8, y + h, w - PX * 16, PX * 2, palette.rockDark);

    // Chunky stone bricks along the lower rim
    for (let bx = x + 9; bx < x + w - 18; bx += 21) {
      pxRect(ctx, bx, y + 15, 12, 6, ((bx / 3) % 2 === 0) ? palette.rockLight : palette.dirtDark);
    }

    // Lush emerald grass top
    renderGrassCap(ctx, x, y, w);
  }

  function renderSummitPlatform(ctx, plat) {
    const { palette } = CONFIG;
    const { x, y, w, h } = plat;
    const pulse = 0.65 + 0.35 * Math.sin(engine.elapsedTime * 3.2);

    // Carved ruin silhouette
    pxRect(ctx, x, y, w, h, palette.outlineDark);
    pxRect(ctx, x + 9, y + h, w - 18, 6, palette.outlineDark);
    pxRect(ctx, x + 21, y + h + 6, w - 42, 6, palette.outlineDark);

    // Bright pale carved stone body
    pxRect(ctx, x + PX, y + PX, w - PX * 2, h - PX * 2, palette.ruinMain);
    pxRect(ctx, x + PX, y + PX, w - PX * 2, PX * 2, palette.ruinLight);
    pxRect(ctx, x + PX, y + h - PX * 2, w - PX * 2, PX, palette.ruinShade);

    // Lower keystone taper
    pxRect(ctx, x + 12, y + h, w - 24, 3, palette.ruinShade);
    pxRect(ctx, x + 24, y + h + 3, w - 48, 3, palette.ruinDark);

    // Stone brick seams
    for (let sx = x + 24; sx < x + w - 12; sx += 24) {
      pxRect(ctx, sx, y + 9, PX, h - 12, palette.ruinShade);
    }

    // Glowing cyan rune strip embedded in the summit ledge
    ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(3)})`;
    ctx.fillRect(x + 21, y + 12, w - 42, PX);
    pxRect(ctx, x + w * 0.5 - 12, y + 12, 24, PX, palette.runeBright);

    // Golden corner caps signaling the landmark top terrace
    pxRect(ctx, x + PX, y + PX, 12, 9, palette.goldMain);
    pxRect(ctx, x + PX, y + PX, 9, 3, palette.goldLight);
    pxRect(ctx, x + w - 15, y + PX, 12, 9, palette.goldMain);
    pxRect(ctx, x + w - 12, y + PX, 9, 3, palette.goldLight);
  }

  function renderDesignatedPlatforms(ctx) {
    const lvl = WorldManager.currentLevel;
    for (const plat of lvl.designatedPlatforms) {
      const linked = lvl.interactables.find((i) => i.linkedPlatformId === plat.id);
      const state = linked ? WorldManager.interactableStates.get(linked.id) : null;
      const active = Boolean(state && state.active);
      const byClone = Boolean(state && state.activatedByClone);

      if (active) {
        const mainCol = byClone ? "#38bdf8" : "#34d399";
        const lightCol = byClone ? "#aef0ff" : "#a7f3d0";
        pxRect(ctx, plat.x, plat.y, plat.w, plat.h, "#0f172a");
        pxRect(ctx, plat.x + PX, plat.y + PX, plat.w - PX * 2, plat.h - PX * 2, mainCol);
        pxRect(ctx, plat.x + PX, plat.y + PX, plat.w - PX * 2, PX, lightCol);
      } else {
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(plat.x + 1, plat.y + 1, plat.w - 2, plat.h - 2);
        ctx.restore();
      }
    }
  }

  function renderInteractables(ctx) {
    for (const item of WorldManager.currentLevel.interactables) {
      const state = WorldManager.interactableStates.get(item.id);
      const active = Boolean(state && state.active);
      const byClone = Boolean(state && state.activatedByClone);
      const accent = byClone ? "#38bdf8" : "#34d399";

      if (item.kind === "pressure_plate") {
        const pressOffset = active ? PX : 0;
        pxRect(ctx, item.x - PX, item.y + item.h - PX, item.w + PX * 2, PX, "#1e293b");
        pxRect(
          ctx,
          item.x,
          item.y + pressOffset,
          item.w,
          item.h - pressOffset,
          active ? accent : "#f59e0b"
        );
      } else if (item.kind === "switch") {
        pxRect(ctx, item.x, item.y, item.w, item.h, "#1e293b");
        pxRect(
          ctx,
          item.x + PX,
          item.y + PX,
          item.w - PX * 2,
          item.h - PX * 2,
          active ? accent : "#f59e0b"
        );
        pxRect(ctx, item.x + PX * 2, item.y + PX * 2, PX * 3, PX * 3, active ? "#ffffff" : "#fde68a");
      }

      // Sequence order badge for multi-switch puzzles
      if (item.sequenceOrder) {
        drawPixelText(ctx, `${item.sequenceOrder}`, item.x + item.w * 0.5, item.y - 10, 10, active ? "#34d399" : "#fde68a", "#0f172a");
      }

      // Visual feedback pulse ring when activated
      if (state && state.pulse > 0) {
        ctx.save();
        ctx.strokeStyle = byClone
          ? `rgba(56, 189, 248, ${state.pulse.toFixed(2)})`
          : `rgba(52, 211, 153, ${state.pulse.toFixed(2)})`;
        ctx.lineWidth = 2;
        const pad = Math.round((1 - state.pulse) * 12);
        ctx.strokeRect(item.x - pad, item.y - pad, item.w + pad * 2, item.h + pad * 2);
        ctx.restore();
      }
    }
  }

  function renderMovingPlatforms(ctx) {
    for (const mp of WorldManager.movingPlatformStates) {
      const isShifting = mp.kind === "shifting";
      const mainCol = isShifting ? "#38bdf8" : "#f59e0b";
      const lightCol = isShifting ? "#aef0ff" : "#fde68a";
      const darkCol = isShifting ? "#0284c7" : "#b45309";
      pxRect(ctx, mp.x, mp.y, mp.w, mp.h, "#1e293b");
      pxRect(ctx, mp.x + PX, mp.y + PX, mp.w - PX * 2, mp.h - PX * 2, mainCol);
      pxRect(ctx, mp.x + PX, mp.y + PX, mp.w - PX * 2, PX, lightCol);
      pxRect(ctx, mp.x + PX * 3, mp.y + PX * 3, mp.w - PX * 6, PX, darkCol);
    }
  }

  function renderDisappearingPlatforms(ctx) {
    const flash = Math.sin(engine.elapsedTime * 16) > 0;
    for (const dp of WorldManager.disappearingPlatformStates) {
      if (dp.solid) {
        if (dp.warning && !flash) {
          ctx.save();
          ctx.globalAlpha = 0.45;
          renderFloatingPlatform(ctx, dp);
          ctx.restore();
        } else {
          renderFloatingPlatform(ctx, dp);
        }
      } else {
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(dp.x + 1, dp.y + 1, dp.w - 2, dp.h - 2);
        ctx.restore();
      }
    }
  }

  function renderPlatforms(ctx) {
    for (const plat of WorldManager.currentLevel.platforms) {
      if (plat.kind === "ground") {
        renderGroundPlatform(ctx, plat);
      } else if (plat.kind === "summit") {
        renderSummitPlatform(ctx, plat);
      } else {
        renderFloatingPlatform(ctx, plat);
      }
    }
    renderDisappearingPlatforms(ctx);
    renderMovingPlatforms(ctx);
    renderDesignatedPlatforms(ctx);
  }

  // ------------------------------------------------------------------------
  // 11. DECORATIVE SCENERY RENDERERS (Non-colliding)
  // ------------------------------------------------------------------------
  function renderPineTree(ctx, x, baseY, scale) {
    const { palette } = CONFIG;
    const u = PX * scale;

    // Trunk
    pxRect(ctx, x - u, baseY - u * 5, u * 2, u * 5, palette.trunkDark);
    pxRect(ctx, x - u, baseY - u * 5, u, u * 5, palette.trunkLight);

    // Three layered conifer tiers
    const tiers = [
      { bottom: 4, halfW: 5, h: 4 },
      { bottom: 7, halfW: 4, h: 4 },
      { bottom: 10, halfW: 3, h: 3 },
    ];
    for (const t of tiers) {
      const ty = baseY - t.bottom * u;
      pxRect(ctx, x - t.halfW * u, ty - t.h * u, t.halfW * 2 * u, t.h * u, palette.pineDark);
      pxRect(ctx, x - (t.halfW - 1) * u, ty - (t.h + 1) * u, (t.halfW - 1) * 2 * u, u, palette.pineMain);
      pxRect(ctx, x - t.halfW * u, ty - t.h * u, t.halfW * u, (t.h - 1) * u, palette.pineMain);
      pxRect(ctx, x + u, ty - (t.h - 1) * u, (t.halfW - 1) * u, u * 2, palette.pineLight);
    }
    // Crown pixel
    pxRect(ctx, x - u, baseY - 14 * u, u * 2, u * 2, palette.pineLight);
  }

  function renderBush(ctx, b) {
    const { palette } = CONFIG;
    const { x, y, w } = b;

    pxRect(ctx, x, y - 15, w, 15, palette.bushDark);
    pxRect(ctx, x + 6, y - 21, w - 12, 9, palette.bushMain);
    pxRect(ctx, x + 3, y - 15, w - 6, 9, palette.bushMain);
    pxRect(ctx, x + 9, y - 18, Math.floor((w - 18) * 0.6), 6, palette.bushLight);

    if (b.berries) {
      pxRect(ctx, x + 12, y - 12, PX, PX, palette.berryRed);
      pxRect(ctx, x + w - 18, y - 9, PX, PX, palette.berryRed);
      pxRect(ctx, x + Math.floor(w * 0.5), y - 15, PX, PX, palette.berryRed);
    }
  }

  function renderFlower(ctx, f) {
    const { palette } = CONFIG;
    const sway = Math.sin(engine.elapsedTime * 2.2 + f.x * 0.05) > 0.35 ? PX : 0;
    const petalColor =
      f.color === "yellow"
        ? palette.flowerYellow
        : f.color === "coral"
          ? palette.flowerCoral
          : palette.flowerWhite;

    pxRect(ctx, f.x, f.y - 9, PX, 9, palette.grassMid);
    pxRect(ctx, f.x + sway - PX, f.y - 12, PX * 3, PX, petalColor);
    pxRect(ctx, f.x + sway, f.y - 15, PX, PX * 3, petalColor);
    pxRect(ctx, f.x + sway, f.y - 12, PX, PX, f.color === "yellow" ? "#ff922b" : palette.flowerYellow);
  }

  function renderMushroom(ctx, m) {
    pxRect(ctx, m.x - PX, m.y - 9, PX * 2, 9, "#f5ead6");
    pxRect(ctx, m.x, m.y - 9, PX, 9, "#dfd0b6");
    pxRect(ctx, m.x - PX * 3, m.y - 15, PX * 6, 6, "#e63946");
    pxRect(ctx, m.x - PX * 2, m.y - 18, PX * 4, PX, "#ff5c6c");
    pxRect(ctx, m.x - PX * 2, m.y - 15, PX, PX, "#ffffff");
    pxRect(ctx, m.x + PX, m.y - 12, PX, PX, "#ffffff");
  }

  function renderSignpost(ctx, s) {
    const { palette } = CONFIG;
    pxRect(ctx, s.x, s.y - 30, 6, 30, palette.woodDark);
    pxRect(ctx, s.x, s.y - 30, 3, 30, palette.woodMain);
    pxRect(ctx, s.x - 9, s.y - 36, 27, 15, palette.outlineDark);
    pxRect(ctx, s.x - 6, s.y - 33, 21, 9, palette.woodMain);
    pxRect(ctx, s.x - 6, s.y - 33, 18, 3, palette.woodLight);
    pxRect(ctx, s.x + 15, s.y - 33, 6, 9, palette.woodMain);
    pxRect(ctx, s.x + 18, s.y - 30, 3, 3, palette.woodLight);
    pxRect(ctx, s.x - 3, s.y - 27, 12, 3, palette.flowerYellow);
    pxRect(ctx, s.x + 6, s.y - 30, 3, 9, palette.flowerYellow);
  }

  function renderCrate(ctx, c) {
    const { palette } = CONFIG;
    const s = c.size;
    pxRect(ctx, c.x, c.y - s, s, s, palette.outlineDark);
    pxRect(ctx, c.x + PX, c.y - s + PX, s - PX * 2, s - PX * 2, palette.woodMain);
    pxRect(ctx, c.x + PX, c.y - s + PX, s - PX * 2, PX, palette.woodLight);
    pxRect(ctx, c.x + PX, c.y - Math.floor(s * 0.5), s - PX * 2, PX, palette.woodDark);
    pxRect(ctx, c.x + PX * 2, c.y - s + PX * 2, PX, s - PX * 4, palette.woodDark);
    pxRect(ctx, c.x + s - PX * 3, c.y - s + PX * 2, PX, s - PX * 4, palette.woodDark);
  }

  function renderRuinPillar(ctx, p) {
    const { palette } = CONFIG;
    const x = p.x;
    const y = p.y - p.h;
    pxRect(ctx, x, y, 21, p.h, palette.ruinShade);
    pxRect(ctx, x + PX, y, 12, p.h, palette.ruinMain);
    pxRect(ctx, x - PX, y, 27, 6, palette.ruinLight);
    pxRect(ctx, x, y + 6, 9, 6, palette.grassMain);
    pxRect(ctx, x + 3, y + 12, PX, 6, palette.grassMid);
  }

  function renderSummitBeaconArch(ctx) {
    const { palette } = CONFIG;
    const cx = LEVEL_01.goalHint.x;
    const baseY = LEVEL_01.goalHint.y;
    const floatOffset = Math.round(Math.sin(engine.elapsedTime * 2.6)) * PX;

    const leftX = cx - 42;
    const rightX = cx + 24;
    for (const px of [leftX, rightX]) {
      pxRect(ctx, px, baseY - 54, 18, 54, palette.outlineDark);
      pxRect(ctx, px + PX, baseY - 51, 12, 51, palette.ruinMain);
      pxRect(ctx, px + PX, baseY - 51, PX, 51, palette.ruinLight);
      pxRect(ctx, px - PX, baseY - 57, 24, 6, palette.goldMain);
      pxRect(ctx, px - PX, baseY - 57, 18, PX, palette.goldLight);
      pxRect(ctx, px + 6, baseY - 30, 6, 12, palette.runeGlow);
    }

    // Floating geometric crystal diamond inside arch (echoing Phase 01 emblem)
    const cy = baseY - 30 + floatOffset;
    pxRect(ctx, cx - 12, cy - 12, 24, 24, "rgba(56, 189, 248, 0.28)");
    pxRect(ctx, cx - 6, cy - 12, 12, 24, palette.runeGlow);
    pxRect(ctx, cx - 12, cy - 6, 24, 12, palette.runeGlow);
    pxRect(ctx, cx - 6, cy - 6, 12, 12, palette.runeBright);
    pxRect(ctx, cx - 3, cy - 6, 6, 6, "#ffffff");
  }

  function renderGrassTufts(ctx) {
    const { palette } = CONFIG;
    for (const tx of LEVEL_01.decorations.tufts) {
      pxRect(ctx, tx, 474, PX, 6, palette.grassHighlight);
      pxRect(ctx, tx + PX * 2, 477, PX, 3, palette.grassMain);
    }
  }

  function renderExitDoor(ctx) {
    const door = WorldManager.currentLevel.exitDoor;
    if (!door) return;

    const anyActive = Array.from(WorldManager.interactableStates.values()).some((s) => s.active);
    const unlocked = anyActive || WorldManager.levelComplete;

    // Door frame
    pxRect(ctx, door.x - PX, door.y - PX, door.w + PX * 2, door.h + PX, "#1e293b");
    pxRect(ctx, door.x, door.y, door.w, door.h, unlocked ? "#065f46" : "#334155");
    pxRect(ctx, door.x + PX * 2, door.y + PX * 2, door.w - PX * 4, door.h - PX * 2, unlocked ? "#10b981" : "#475569");
    if (unlocked) {
      pxRect(ctx, door.x + PX * 3, door.y + PX * 3, door.w - PX * 6, door.h - PX * 4, "#6ee7b7");
      if (WorldManager.currentLevelNumber === 4) {
        // Swirling celestial portal animation for the final exit
        const pulse = Math.sin(engine.elapsedTime * 6) * PX;
        pxRect(ctx, door.x + PX * 2, door.y + PX * 4 + pulse, door.w - PX * 4, PX * 2, "#38bdf8");
        pxRect(ctx, door.x + PX * 4, door.y + PX * 8 - pulse, door.w - PX * 8, PX * 2, "#c084fc");
      }
    }
    // Door handle / emblem
    pxRect(ctx, door.x + door.w - PX * 3, door.y + Math.floor(door.h * 0.5), PX, PX * 2, "#fde68a");
  }

  const CONTINUE_BTN = Object.freeze({ x: 360, y: 298, w: 240, h: 34 });
  const SECONDARY_BTN = Object.freeze({ x: 360, y: 340, w: 240, h: 30 });

  const MENU_BTNS = Object.freeze([
    { id: "start", label: "START GAME", x: 360, y: 186, w: 240, h: 36 },
    { id: "levels", label: "LEVEL SELECT", x: 360, y: 232, w: 240, h: 36 },
    { id: "howto", label: "HOW TO PLAY", x: 360, y: 278, w: 240, h: 36 },
    { id: "settings", label: "SETTINGS", x: 360, y: 324, w: 240, h: 36 },
  ]);
  const BACK_BTN = Object.freeze({ x: 360, y: 384, w: 240, h: 34 });

  function renderMenuScreens(ctx) {
    if (engine.state === GameState.MENU) {
      pxRect(ctx, 270, 120, 420, 270, "rgba(15, 23, 42, 0.92)");
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.strokeRect(270, 120, 420, 270);
      drawPixelText(ctx, "MAIN MENU", 480, 152, 18, "#7dd3fc", "#0f172a");
      for (const b of MENU_BTNS) {
        pxRect(ctx, b.x, b.y, b.w, b.h, "#0284c7");
        ctx.strokeStyle = "#bae6fd";
        ctx.strokeRect(b.x, b.y, b.w, b.h);
        drawPixelText(ctx, b.label, 480, b.y + 18, 12, "#ffffff", "#0f172a");
      }
      return true;
    }

    if (engine.state === GameState.LEVEL_SELECT) {
      pxRect(ctx, 240, 120, 480, 315, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.strokeRect(240, 120, 480, 315);
      drawPixelText(ctx, "SELECT LEVEL", 480, 152, 18, "#7dd3fc", "#0f172a");
      const names = ["1. THE FIRST ECHO", "2. SHIFTING HEIGHTS", "3. ECHOES OF DANGER", "4. THE FINAL REFLECTION"];
      for (let i = 0; i < 4; i += 1) {
        const by = 182 + i * 44;
        pxRect(ctx, 320, by, 320, 34, "#1e293b");
        ctx.strokeStyle = "#7dd3fc";
        ctx.strokeRect(320, by, 320, 34);
        drawPixelText(ctx, names[i], 480, by + 17, 11, "#ffffff", "#0f172a");
      }
      pxRect(ctx, BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h, "#334155");
      ctx.strokeRect(BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h);
      drawPixelText(ctx, "BACK", 480, BACK_BTN.y + 17, 12, "#e2e8f0", "#0f172a");
      return true;
    }

    if (engine.state === GameState.HOW_TO_PLAY) {
      pxRect(ctx, 210, 120, 540, 315, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.strokeRect(210, 120, 540, 315);
      drawPixelText(ctx, "HOW TO PLAY", 480, 152, 18, "#7dd3fc", "#0f172a");
      drawPixelText(ctx, "MOVE: A/D OR ARROW KEYS", 480, 198, 12, "#fde68a", "#0f172a");
      drawPixelText(ctx, "JUMP: W / UP / SPACE", 480, 228, 12, "#fde68a", "#0f172a");
      drawPixelText(ctx, "CREATE CLONE: PRESS [C] TO REPLAY LAST 4s", 480, 258, 12, "#6ee7b7", "#0f172a");
      drawPixelText(ctx, "PAUSE: ESC / P   |   RETRY: R", 480, 288, 12, "#cbd5e1", "#0f172a");
      pxRect(ctx, BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h, "#334155");
      ctx.strokeRect(BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h);
      drawPixelText(ctx, "BACK", 480, BACK_BTN.y + 17, 12, "#e2e8f0", "#0f172a");
      return true;
    }

    if (engine.state === GameState.SETTINGS) {
      pxRect(ctx, 240, 120, 480, 315, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.strokeRect(240, 120, 480, 315);
      drawPixelText(ctx, "SETTINGS", 480, 152, 18, "#7dd3fc", "#0f172a");
      pxRect(ctx, 320, 210, 320, 40, AudioSystem.muted ? "#991b1b" : "#059669");
      ctx.strokeStyle = "#bae6fd";
      ctx.strokeRect(320, 210, 320, 40);
      drawPixelText(ctx, `AUDIO & MUSIC: ${AudioSystem.muted ? "MUTED" : "ON"}`, 480, 230, 12, "#ffffff", "#0f172a");
      pxRect(ctx, BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h, "#334155");
      ctx.strokeRect(BACK_BTN.x, BACK_BTN.y, BACK_BTN.w, BACK_BTN.h);
      drawPixelText(ctx, "BACK", 480, BACK_BTN.y + 17, 12, "#e2e8f0", "#0f172a");
      return true;
    }

    if (engine.state === GameState.PAUSED) {
      pxRect(ctx, 270, 138, 420, 246, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 2;
      ctx.strokeRect(270, 138, 420, 246);
      drawPixelText(ctx, "PAUSED", 480, 174, 20, "#fde68a", "#0f172a");
      pxRect(ctx, 360, 210, 240, 34, "#059669");
      ctx.strokeRect(360, 210, 240, 34);
      drawPixelText(ctx, "RESUME", 480, 227, 12, "#ffffff", "#0f172a");
      pxRect(ctx, 360, 256, 240, 34, "#0284c7");
      ctx.strokeRect(360, 256, 240, 34);
      drawPixelText(ctx, "RESTART LEVEL", 480, 273, 12, "#ffffff", "#0f172a");
      pxRect(ctx, 360, 302, 240, 34, "#334155");
      ctx.strokeRect(360, 302, 240, 34);
      drawPixelText(ctx, "MAIN MENU", 480, 319, 12, "#e2e8f0", "#0f172a");
      return true;
    }
    return false;
  }

  function renderTutorialPrompts(ctx) {
    if (renderMenuScreens(ctx)) return;
    if (engine.state === GameState.VICTORY) {
      pxRect(ctx, 225, 138, 510, 246, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 3;
      ctx.strokeRect(225, 138, 510, 246);
      drawPixelText(ctx, "VICTORY! ALL 4 LEVELS COMPLETE", 480, 172, 18, "#fde68a", "#0f172a");
      drawPixelText(ctx, "CLONE CLIMBER G0034 MASTERED", 480, 200, 12, "#bae6fd", "#0f172a");
      drawPixelText(ctx, `FINAL TIME: ${WorldManager.completionTime.toFixed(2)}s`, 480, 232, 13, "#cbd5e1", "#0f172a");
      drawPixelText(ctx, `FINAL SCORE: ${WorldManager.score}`, 480, 260, 15, "#6ee7b7", "#0f172a");
      drawPixelText(ctx, "PROGRESS: 4 / 4 LEVELS", 480, 282, 11, "#94a3b8", "#0f172a");

      pxRect(ctx, CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h, "#059669");
      ctx.strokeStyle = "#6ee7b7";
      ctx.lineWidth = 2;
      ctx.strokeRect(CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h);
      drawPixelText(ctx, "PLAY AGAIN (LEVEL 1)", 480, CONTINUE_BTN.y + 17, 12, "#ffffff", "#0f172a");
      return;
    }

    if (engine.state === GameState.GAME_OVER) {
      pxRect(ctx, 240, 138, 480, 246, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#ff4d6d";
      ctx.lineWidth = 3;
      ctx.strokeRect(240, 138, 480, 246);
      drawPixelText(ctx, "GAME OVER — TIME EXPIRED", 480, 174, 18, "#ff4d6d", "#0f172a");
      drawPixelText(ctx, `LEVEL ${WorldManager.currentLevelNumber}: ${WorldManager.currentLevel.name}`, 480, 204, 12, "#cbd5e1", "#0f172a");
      drawPixelText(ctx, `SCORE: ${WorldManager.score}  |  PROGRESS: ${WorldManager.currentLevelNumber}/4`, 480, 240, 12, "#fde68a", "#0f172a");

      pxRect(ctx, CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h, "#0284c7");
      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 2;
      ctx.strokeRect(CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h);
      drawPixelText(ctx, "RETRY LEVEL", 480, CONTINUE_BTN.y + 17, 12, "#ffffff", "#0f172a");

      pxRect(ctx, SECONDARY_BTN.x, SECONDARY_BTN.y, SECONDARY_BTN.w, SECONDARY_BTN.h, "#334155");
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.strokeRect(SECONDARY_BTN.x, SECONDARY_BTN.y, SECONDARY_BTN.w, SECONDARY_BTN.h);
      drawPixelText(ctx, "PLAY AGAIN (LEVEL 1)", 480, SECONDARY_BTN.y + 15, 11, "#e2e8f0", "#0f172a");
      return;
    }

    if (engine.state === GameState.LEVEL_COMPLETE) {
      pxRect(ctx, 255, 138, 450, 246, "rgba(15, 23, 42, 0.94)");
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2;
      ctx.strokeRect(255, 138, 450, 246);

      drawPixelText(ctx, `LEVEL ${WorldManager.currentLevelNumber} COMPLETE!`, 480, 170, 20, "#6ee7b7", "#0f172a");
      drawPixelText(ctx, WorldManager.currentLevel.name, 480, 198, 12, "#bae6fd", "#0f172a");
      drawPixelText(ctx, `TIME: ${WorldManager.completionTime.toFixed(2)}s  |  SCORE: ${WorldManager.score}`, 480, 232, 13, "#fde68a", "#0f172a");
      drawPixelText(ctx, `LEVEL PROGRESS: ${WorldManager.currentLevelNumber} / 4`, 480, 260, 11, "#cbd5e1", "#0f172a");

      pxRect(ctx, CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h, "#0284c7");
      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 2;
      ctx.strokeRect(CONTINUE_BTN.x, CONTINUE_BTN.y, CONTINUE_BTN.w, CONTINUE_BTN.h);
      drawPixelText(ctx, `CONTINUE TO LEVEL ${WorldManager.currentLevelNumber + 1}`, 480, CONTINUE_BTN.y + 17, 12, "#ffffff", "#0f172a");

      pxRect(ctx, SECONDARY_BTN.x, SECONDARY_BTN.y, SECONDARY_BTN.w, SECONDARY_BTN.h, "#334155");
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.strokeRect(SECONDARY_BTN.x, SECONDARY_BTN.y, SECONDARY_BTN.w, SECONDARY_BTN.h);
      drawPixelText(ctx, "RETRY LEVEL", 480, SECONDARY_BTN.y + 15, 11, "#e2e8f0", "#0f172a");
      return;
    }

    const obj = WorldManager.objectives;
    let msg = "STEP 1: MOVE AROUND TO RECORD 0.4s+";
    let color = "#fde68a";
    if (obj.recordedMovement && !obj.createdClone) {
      msg = "STEP 2: STAND ON PLATE & PRESS [C] TO CLONE";
      color = "#7dd3fc";
    } else if (obj.createdClone && !obj.activatedSwitch) {
      msg = "STEP 3: ACTIVATE THE ORANGE PRESSURE PLATE";
      color = "#fde68a";
    } else if (obj.activatedSwitch) {
      msg = "STEP 4: CLIMB THE BRIDGE TO THE EXIT DOOR!";
      color = "#6ee7b7";
    }

    pxRect(ctx, 240, 108, 480, 24, "rgba(15, 23, 42, 0.78)");
    drawPixelText(ctx, msg, 480, 120, 11, color, "#0f172a");
  }

  function renderObjectivesPanel(ctx) {
    const obj = WorldManager.objectives;
    const items = [
      { label: "Record movement", done: obj.recordedMovement },
      { label: "Create clone [C]", done: obj.createdClone },
      { label: "Activate switch", done: obj.activatedSwitch },
      { label: "Reach the exit", done: obj.reachedExit },
    ];
    const doneCount = items.filter((i) => i.done).length;

    const px = 12;
    const py = 42;
    const pw = 198;
    const ph = 90;
    pxRect(ctx, px, py, pw, ph, CONFIG.palette.uiBg);
    ctx.strokeStyle = CONFIG.palette.uiBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);

    drawPixelText(ctx, `OBJECTIVES ${doneCount}/4`, px + 10, py + 14, 10, CONFIG.palette.uiSub, "#0f172a", "left");

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      const iy = py + 32 + i * 15;
      const mark = item.done ? "[x]" : "[ ]";
      const col = item.done ? "#34d399" : "#cbd5e1";
      drawPixelText(ctx, `${mark} ${item.label}`, px + 10, iy, 10, col, "#0f172a", "left");
    }
  }

  function renderDecorations(ctx) {
    const dec = WorldManager.currentLevel.decorations;

    for (const p of dec.ruinPillars) renderRuinPillar(ctx, p);
    for (const t of dec.trees) renderPineTree(ctx, t.x, t.y, t.scale);
    for (const b of dec.bushes) renderBush(ctx, b);
    for (const s of dec.signposts) renderSignpost(ctx, s);
    for (const c of dec.crates) renderCrate(ctx, c);
    for (const m of dec.mushrooms) renderMushroom(ctx, m);
    for (const f of dec.flowers) renderFlower(ctx, f);

    renderGrassTufts(ctx);
    renderExitDoor(ctx);
  }

  function renderAmbientParticles(ctx) {
    for (const p of engine.particles) {
      const driftX = snap(Math.sin(engine.elapsedTime * 1.2 + p.driftPhase) * p.driftAmp);
      pxRect(ctx, p.x + driftX, snap(p.y), p.size, p.size, p.tint);
    }
  }

  // ------------------------------------------------------------------------
  // 12. HUD & TITLE OVERLAY (Compact so the full level remains clearly visible)
  // ------------------------------------------------------------------------
  function renderTitleBanner(ctx) {
    const { canvasWidth: w, palette } = CONFIG;
    const cx = w * 0.5;

    drawPixelText(ctx, CONFIG.title, cx, 42, 34, palette.uiText, "#16324f");

    const badgeW = 192;
    const badgeH = 21;
    const bx = snap(cx - badgeW * 0.5);
    const by = 66;
    pxRect(ctx, bx, by, badgeW, badgeH, palette.uiBg);
    ctx.strokeStyle = palette.uiBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, badgeW, badgeH);

    drawPixelText(ctx, `${CONFIG.code}  •  ${CONFIG.phase}`, cx, by + 11, 12, palette.uiSub, "#0f172a");
  }

  function renderGameplayHUD(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;

    // Top-left loop status & live score pills
    pxRect(ctx, 12, 12, 114, 21, palette.uiBg);
    pxRect(ctx, 21, 19, 6, 6, palette.statusOnline);
    drawPixelText(ctx, "LOOP 60HZ", 75, 23, 11, palette.uiText, "#0f172a");

    pxRect(ctx, 132, 12, 114, 21, palette.uiBg);
    drawPixelText(ctx, `SCORE ${WorldManager.score}`, 189, 23, 11, "#fde68a", "#0f172a");

    // Top-right Clone & Recording HUD panel
    const panelW = 216;
    const panelH = 60;
    const px = w - panelW - 12;
    const py = 12;
    pxRect(ctx, px, py, panelW, panelH, palette.uiBg);
    ctx.strokeStyle = palette.uiBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, panelW, panelH);

    // 1. Recording status + 4.0s fill bar + flashing RECORDING indicator
    const recSec = MovementRecorder.getBufferDuration();
    const recRatio = Math.min(1, recSec / MovementRecorder.maxDuration);
    const isRec = MovementRecorder.recording;
    const recFlash = isRec && Math.sin(engine.elapsedTime * 12) > 0;

    pxRect(ctx, px + 9, py + 11, 6, 6, isRec ? (recFlash ? "#ff4d6d" : "#fbbf24") : "#64748b");
    drawPixelText(
      ctx,
      isRec ? `REC ${recSec.toFixed(1)}s` : "PRESS [C]",
      px + 54,
      py + 14,
      10,
      isRec ? "#ff4d6d" : palette.uiText,
      "#0f172a"
    );

    // Recording progress bar
    const barX = px + 96;
    const barW = 66;
    pxRect(ctx, barX, py + 11, barW, 6, "#1e293b");
    pxRect(ctx, barX, py + 11, Math.round(barW * recRatio), 6, isRec ? "#ff4d6d" : "#34d399");

    // Ready / Recording indicator badge
    drawPixelText(
      ctx,
      isRec ? "REC" : "IDLE",
      px + 189,
      py + 14,
      9,
      isRec ? "#ff4d6d" : "#94a3b8",
      "#0f172a"
    );

    // 2. Clone availability & replay progress bar
    const activeClone = WorldManager.clones[0] || null;
    if (activeClone) {
      const dur = Math.max(0.01, activeClone.sequence.duration);
      const rem = Math.max(0, dur - activeClone.elapsed);
      const replayRatio = Math.min(1, activeClone.elapsed / dur);

      pxRect(ctx, px + 9, py + 38, 6, 6, "#38bdf8");
      drawPixelText(ctx, `REPLAY ${rem.toFixed(1)}s`, px + 60, py + 41, 10, "#7dd3fc", "#0f172a");
      pxRect(ctx, barX + 12, py + 38, barW - 12, 6, "#1e293b");
      pxRect(ctx, barX + 12, py + 38, Math.round((barW - 12) * replayRatio), 6, "#38bdf8");
      drawPixelText(ctx, "BUSY", px + 189, py + 41, 9, "#38bdf8", "#0f172a");
    } else {
      const text = isRec ? "RECORDING... [C] STOP" : "CLONE: PRESS [C]";
      pxRect(ctx, px + 9, py + 38, 6, 6, isRec ? "#ff4d6d" : "#34d399");
      drawPixelText(
        ctx,
        text,
        px + 114,
        py + 41,
        10,
        isRec ? "#fde68a" : "#a7f3d0",
        "#0f172a"
      );
    }

    // Prominent Level 2 Countdown Timer & 30s / 10s Warning Effects
    if (WorldManager.currentLevel.timeLimit) {
      const rem = WorldManager.timeRemaining;
      const isCrit = rem <= 10;
      const isWarn = rem <= 30 && rem > 10;
      const flash = isCrit ? Math.sin(engine.elapsedTime * 10) > 0 : isWarn ? Math.sin(engine.elapsedTime * 4) > 0 : false;

      if (isCrit && !WorldManager.levelComplete && !WorldManager.timeExpired) {
        ctx.save();
        ctx.strokeStyle = flash ? "rgba(255, 77, 109, 0.55)" : "rgba(255, 77, 109, 0.2)";
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();
      }

      const timerW = 162;
      const timerH = 30;
      const tx = Math.round((w - timerW) * 0.5);
      const ty = 94;
      pxRect(ctx, tx, ty, timerW, timerH, palette.uiBg);
      ctx.strokeStyle = isCrit ? "#ff4d6d" : isWarn ? "#fbbf24" : palette.uiBorder;
      ctx.lineWidth = 2;
      ctx.strokeRect(tx, ty, timerW, timerH);

      const textCol = isCrit ? (flash ? "#ffffff" : "#ff4d6d") : isWarn ? "#fde68a" : "#f8fafc";
      drawPixelText(ctx, `TIME ${rem.toFixed(1)}s`, w * 0.5, ty + 15, 14, textCol, "#0f172a");
    }

    // Bottom-left stage label
    pxRect(ctx, 12, h - 27, 138, 18, palette.uiBg);
    drawPixelText(ctx, WorldManager.currentLevel.name, 81, h - 18, 10, palette.uiText, "#0f172a");

    // Bottom-center on-screen controls instructions
    const instrW = 504;
    const instrX = Math.round((w - instrW) * 0.5);
    pxRect(ctx, instrX, h - 27, instrW, 18, palette.uiBg);
    drawPixelText(
      ctx,
      "MOVE: A/D or ARROWS  |  JUMP: W/UP/SPACE  |  CLONE: C  |  RETRY: R",
      w * 0.5,
      h - 18,
      10,
      palette.uiSub,
      "#0f172a"
    );

    // Bottom-right resolution & FPS
    const label = `${w}x${h}  FPS ${engine.fps}`;
    pxRect(ctx, w - 138, h - 27, 126, 18, palette.uiBg);
    drawPixelText(ctx, label, w - 75, h - 18, 10, palette.uiSub, "#0f172a");
  }

  function renderClones(ctx) {
    if (WorldManager.clones.length === 0) return;

    const clone = WorldManager.clones[0];
    const x = Math.round(clone.x);
    const y = Math.round(clone.y);
    const f = clone.facing;
    const t = clone.animTimer;

    const isIdle = clone.animState === "idle";
    const isWalk = clone.animState === "walk";
    const isJump = clone.animState === "jump";
    const isFall = clone.animState === "fall";
    const isLand = clone.animState === "land";

    const bobY = isLand ? PX : isIdle && Math.sin(t * 4) > 0.3 ? PX : 0;
    const walkFrame = isWalk ? Math.floor(t * 10) % 4 : 0;
    const leftLegY = isWalk ? (walkFrame === 1 ? -PX : walkFrame === 3 ? PX : 0) : isJump ? -PX : isFall ? PX : 0;
    const rightLegY = isWalk ? (walkFrame === 3 ? -PX : walkFrame === 1 ? PX : 0) : isJump ? -PX : isFall ? PX : 0;
    const scarfLift = isJump ? PX : isFall ? -PX : isWalk && walkFrame % 2 === 1 ? -PX : 0;

    ctx.save();
    ctx.globalAlpha = 0.55;

    // Translucent cyan-teal holographic silhouette
    pxRect(ctx, x + PX, y + bobY, clone.w - PX * 2, clone.h - PX - bobY, "#0f2942");
    pxRect(ctx, x, y + PX + bobY, clone.w, clone.h - PX * 3 - bobY, "#0f2942");

    // Scarf tail
    const scarfX = f === 1 ? x - PX * 2 : x + clone.w;
    pxRect(ctx, scarfX, y + PX * 4 + bobY + scarfLift, PX * 2, PX * 2, "#2dd4bf");
    pxRect(ctx, scarfX + (f === 1 ? -PX : PX), y + PX * 5 + bobY + scarfLift, PX, PX, "#99f6e4");

    // Helmet
    pxRect(ctx, x + PX * 2, y + PX + bobY, PX * 4, PX * 4, "#bae6fd");
    pxRect(ctx, x + PX * 2, y + PX * 4 + bobY, PX * 4, PX, "#7dd3fc");

    // Visor
    const visorX = f === 1 ? x + PX * 4 : x + PX * 2;
    pxRect(ctx, visorX, y + PX * 2 + bobY, PX * 2, PX * 2, "#ffffff");

    // Scarf collar & body
    pxRect(ctx, x + PX * 2, y + PX * 5 + bobY, PX * 4, PX, "#2dd4bf");
    pxRect(ctx, x + PX * 2, y + PX * 6 + bobY, PX * 4, PX * 2, "#0284c7");
    pxRect(ctx, f === 1 ? x + PX * 4 : x + PX * 2, y + PX * 6 + bobY, PX * 2, PX, "#38bdf8");

    // Boots
    pxRect(ctx, x + PX * 2, y + PX * 8 + leftLegY, PX * 2, PX * 2, "#0c4a6e");
    pxRect(ctx, x + PX * 4, y + PX * 8 + rightLegY, PX * 2, PX * 2, "#0369a1");

    ctx.restore();
    drawPixelText(ctx, "CLONE", x + clone.w * 0.5, y - 10, 9, "#7dd3fc", "#0f172a");
  }

  function renderPlayer(ctx) {
    const player = WorldManager.player;
    if (!player) return;

    const x = Math.round(player.x);
    const y = Math.round(player.y);
    const f = player.facing;
    const t = player.animTimer;

    // Animation offsets (snapped to PX = 3)
    const isIdle = player.animState === "idle";
    const isWalk = player.animState === "walk";
    const isJump = player.animState === "jump";

    const bobY = isIdle && Math.sin(t * 4) > 0.3 ? PX : 0;
    const walkFrame = isWalk ? Math.floor(t * 10) % 4 : 0;
    const leftLegY = isWalk ? (walkFrame === 1 ? -PX : walkFrame === 3 ? PX : 0) : isJump ? -PX : 0;
    const rightLegY = isWalk ? (walkFrame === 3 ? -PX : walkFrame === 1 ? PX : 0) : isJump ? (player.vy < 0 ? -PX : PX) : 0;
    const scarfLift = isJump ? (player.vy < 0 ? PX : -PX) : isWalk && walkFrame % 2 === 1 ? -PX : 0;

    // Glowing red outline around player while actively recording
    if (MovementRecorder.recording) {
      const flash = Math.sin(engine.elapsedTime * 12) > 0;
      ctx.save();
      ctx.strokeStyle = flash ? "#ff4d6d" : "#fde68a";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 3, y - 3 + bobY, player.w + 6, player.h + 6 - bobY);
      ctx.restore();
    }

    // Subtle ground shadow when standing on a platform
    if (player.onGround) {
      pxRect(ctx, x + PX, y + player.h - PX, player.w - PX * 2, PX, "rgba(15, 23, 42, 0.35)");
    }

    // Dark outline silhouette for high contrast against all backgrounds
    pxRect(ctx, x + PX, y + bobY, player.w - PX * 2, player.h - PX - bobY, "#1b1421");
    pxRect(ctx, x, y + PX + bobY, player.w, player.h - PX * 3 - bobY, "#1b1421");

    // Fluttering coral-red climbing scarf tail (behind head/torso)
    const scarfX = f === 1 ? x - PX * 2 : x + player.w;
    pxRect(ctx, scarfX, y + PX * 4 + bobY + scarfLift, PX * 2, PX * 2, "#ff4d6d");
    pxRect(ctx, scarfX + (f === 1 ? -PX : PX), y + PX * 5 + bobY + scarfLift, PX, PX, "#ff8787");

    // Helmet / Head (cream-white with shading)
    pxRect(ctx, x + PX * 2, y + PX + bobY, PX * 4, PX * 4, "#f8fafc");
    pxRect(ctx, x + PX * 2, y + PX * 4 + bobY, PX * 4, PX, "#cbd5e1");

    // Glowing cyan visor facing movement direction
    const visorX = f === 1 ? x + PX * 4 : x + PX * 2;
    const blink = isIdle && Math.sin(t * 1.7) > 0.96;
    pxRect(ctx, visorX, y + PX * 2 + bobY, PX * 2, blink ? PX : PX * 2, "#38bdf8");
    if (!blink) {
      pxRect(ctx, visorX, y + PX * 2 + bobY, PX, PX, "#aef0ff");
    }

    // Scarf collar
    pxRect(ctx, x + PX * 2, y + PX * 5 + bobY, PX * 4, PX, "#ff4d6d");

    // Cobalt-blue jacket / torso
    pxRect(ctx, x + PX * 2, y + PX * 6 + bobY, PX * 4, PX * 2, "#2563eb");
    pxRect(ctx, f === 1 ? x + PX * 4 : x + PX * 2, y + PX * 6 + bobY, PX * 2, PX, "#60a5fa");

    // Boots / Legs
    pxRect(ctx, x + PX * 2, y + PX * 8 + leftLegY, PX * 2, PX * 2, "#1e293b");
    pxRect(ctx, x + PX * 4, y + PX * 8 + rightLegY, PX * 2, PX * 2, "#334155");
  }

  // ------------------------------------------------------------------------
  // 13. MAIN RENDER PIPELINE
  // ------------------------------------------------------------------------
  function render(ctx) {
    renderSky(ctx);
    renderClouds(ctx);
    renderBirds(ctx);
    renderBackgroundScenery(ctx);
    renderWaterBasins(ctx);
    renderHazards(ctx);
    renderPlatforms(ctx);
    renderInteractables(ctx);
    renderDecorations(ctx);
    renderClones(ctx);
    renderPlayer(ctx);
    renderAmbientParticles(ctx);
    for (const fp of engine.fxParticles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, fp.life / fp.maxLife);
      pxRect(ctx, fp.x, fp.y, PX, PX, fp.color);
      ctx.restore();
    }
    renderTitleBanner(ctx);
    renderTutorialPrompts(ctx);
    renderObjectivesPanel(ctx);
    renderGameplayHUD(ctx);
    if (engine.popupTimer > 0 && engine.popupText) {
      pxRect(ctx, 270, 138, 420, 26, "rgba(15, 23, 42, 0.9)");
      ctx.strokeStyle = engine.popupColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(270, 138, 420, 26);
      drawPixelText(ctx, engine.popupText, 480, 151, 11, engine.popupColor, "#0f172a");
    }
    if (engine.transitionAlpha > 0) {
      ctx.fillStyle = `rgba(10, 16, 28, ${engine.transitionAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
    }
  }

  // ------------------------------------------------------------------------
  // 14. GAME LOOP LIFECYCLE (Preserved from Phase 01)
  // ------------------------------------------------------------------------
  function gameLoop(timestamp) {
    if (!engine.running) {
      return;
    }

    if (engine.lastTimestamp === 0) {
      engine.lastTimestamp = timestamp;
    }

    const rawDelta = (timestamp - engine.lastTimestamp) / 1000;
    const delta = Math.min(Math.max(rawDelta, 0), CONFIG.maxDelta);
    engine.lastTimestamp = timestamp;

    engine.accumulator += delta;
    while (engine.accumulator >= CONFIG.fixedDelta) {
      update(CONFIG.fixedDelta);
      engine.accumulator -= CONFIG.fixedDelta;
    }

    render(engine.ctx);

    engine.frameCount += 1;
    engine.fpsFrames += 1;
    engine.fpsTimer += rawDelta;
    if (engine.fpsTimer >= 0.5) {
      engine.fps = Math.round(engine.fpsFrames / engine.fpsTimer);
      engine.fpsFrames = 0;
      engine.fpsTimer = 0;
    }

    engine.rafId = window.requestAnimationFrame(gameLoop);
  }

  function startGameLoop() {
    if (engine.running) {
      return;
    }
    engine.running = true;
    engine.lastTimestamp = 0;
    engine.rafId = window.requestAnimationFrame(gameLoop);
  }

  function stopGameLoop() {
    engine.running = false;
    if (engine.rafId !== null) {
      window.cancelAnimationFrame(engine.rafId);
      engine.rafId = null;
    }
  }

  function handleVisibilityChange() {
    if (!document.hidden) {
      engine.lastTimestamp = 0;
      engine.accumulator = 0;
    }
  }

  // ------------------------------------------------------------------------
  // 15. BOOTSTRAP
  // ------------------------------------------------------------------------
  function init() {
    initCanvas();
    InputManager.init();
    loadLevel(1);
    engine.state = GameState.MENU;
    initClouds();
    initBirds();
    initAmbientParticles();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    engine.canvas.addEventListener("click", (e) => {
      AudioSystem.unlock();
      const rect = engine.canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * CONFIG.canvasWidth;
      const cy = ((e.clientY - rect.top) / rect.height) * CONFIG.canvasHeight;

      const hit = (b) => cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h;

      if (engine.state === GameState.MENU) {
        if (hit(MENU_BTNS[0])) loadLevel(1);
        else if (hit(MENU_BTNS[1])) engine.state = GameState.LEVEL_SELECT;
        else if (hit(MENU_BTNS[2])) engine.state = GameState.HOW_TO_PLAY;
        else if (hit(MENU_BTNS[3])) engine.state = GameState.SETTINGS;
        return;
      }

      if (engine.state === GameState.LEVEL_SELECT) {
        for (let i = 0; i < 4; i += 1) {
          if (hit({ x: 320, y: 182 + i * 44, w: 320, h: 34 })) {
            loadLevel(i + 1);
            return;
          }
        }
        if (hit(BACK_BTN)) engine.state = GameState.MENU;
        return;
      }

      if (engine.state === GameState.HOW_TO_PLAY) {
        if (hit(BACK_BTN)) engine.state = GameState.MENU;
        return;
      }

      if (engine.state === GameState.SETTINGS) {
        if (hit({ x: 320, y: 210, w: 320, h: 40 })) AudioSystem.toggleMute();
        else if (hit(BACK_BTN)) engine.state = GameState.MENU;
        return;
      }

      if (engine.state === GameState.PAUSED) {
        if (hit({ x: 360, y: 210, w: 240, h: 34 })) engine.state = GameState.PLAYING;
        else if (hit({ x: 360, y: 256, w: 240, h: 34 })) resetLevel();
        else if (hit({ x: 360, y: 302, w: 240, h: 34 })) engine.state = GameState.MENU;
        return;
      }

      if (engine.state === GameState.PLAYING) return;

      const hitPrimary =
        cx >= CONTINUE_BTN.x &&
        cx <= CONTINUE_BTN.x + CONTINUE_BTN.w &&
        cy >= CONTINUE_BTN.y &&
        cy <= CONTINUE_BTN.y + CONTINUE_BTN.h;
      const hitSecondary =
        cx >= SECONDARY_BTN.x &&
        cx <= SECONDARY_BTN.x + SECONDARY_BTN.w &&
        cy >= SECONDARY_BTN.y &&
        cy <= SECONDARY_BTN.y + SECONDARY_BTN.h;

      if (engine.state === GameState.LEVEL_COMPLETE) {
        if (hitPrimary) loadLevel(WorldManager.currentLevelNumber + 1);
        else if (hitSecondary) resetLevel();
      } else if (engine.state === GameState.GAME_OVER) {
        if (hitPrimary) resetLevel();
        else if (hitSecondary) loadLevel(1);
      } else if (engine.state === GameState.VICTORY && hitPrimary) {
        loadLevel(1);
      }
    });

    // Expose clean namespace for inspection and future phase modules.
    window.CloneClimber = {
      CONFIG,
      GameState,
      LEVEL_01,
      engine,
      collision: Collision,
      recorder: MovementRecorder,
      assets: AssetManager,
      input: InputManager,
      world: WorldManager,
      setMoveSpeed: setPlayerMoveSpeed,
      start: startGameLoop,
      stop: stopGameLoop,
    };

    // Synchronous first frame before starting requestAnimationFrame loop.
    render(engine.ctx);
    startGameLoop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
