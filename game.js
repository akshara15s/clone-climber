/* ==========================================================================
   Clone Climber G0034 — Phase 01 Core Engine Bootstrap
   --------------------------------------------------------------------------
   Scope (Phase 01 only):
     - Initialize 960x540 HTML5 Canvas rendering context
     - Initialize fixed-timestep requestAnimationFrame game loop
     - Render atmospheric blueprint backdrop and live title screen
     - Establish clean, extensible module placeholders for future phases
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. CONFIGURATION
  // ------------------------------------------------------------------------
  const CONFIG = Object.freeze({
    title: "CLONE CLIMBER",
    code: "G0034",
    phase: "PHASE 01",
    subtitle: "CORE ENGINE & CANVAS INITIALIZED",
    canvasWidth: 960,
    canvasHeight: 540,
    fixedDelta: 1 / 60,
    maxDelta: 0.05,
    gridSize: 40,
    ambientParticleCount: 28,
    palette: Object.freeze({
      bgTop: "#0a101a",
      bgMid: "#0f1826",
      bgBottom: "#080d16",
      gridMinor: "rgba(125, 211, 252, 0.045)",
      gridMajor: "rgba(125, 211, 252, 0.095)",
      shaftGlow: "rgba(56, 189, 248, 0.06)",
      accentCyan: "#38bdf8",
      accentTeal: "#2dd4bf",
      accentAmber: "#f59e0b",
      titlePrimary: "#f1f5f9",
      titleShadow: "rgba(56, 189, 248, 0.28)",
      textSecondary: "#94a3b8",
      textDim: "#64748b",
      frameRule: "rgba(148, 163, 184, 0.24)",
      statusOnline: "#34d399",
    }),
  });

  // ------------------------------------------------------------------------
  // 2. GAME STATES (Extensible for future phases)
  // ------------------------------------------------------------------------
  const GameState = Object.freeze({
    BOOT: "BOOT",
    TITLE: "TITLE",
    // Reserved for future phases:
    // PLAYING: "PLAYING",
    // PAUSED: "PAUSED",
    // STAGE_CLEAR: "STAGE_CLEAR",
    // GAME_OVER: "GAME_OVER",
  });

  // ------------------------------------------------------------------------
  // 3. FUTURE PHASE MODULE PLACEHOLDERS
  // ------------------------------------------------------------------------
  const AssetManager = {
    basePath: "./assets/",
    images: new Map(),
    audio: new Map(),
    ready: true,
    // Phase 02+: load sprite sheets, tilesets, and SFX from assets/.
  };

  const InputManager = {
    keys: new Set(),
    // Phase 02+: bind keyboard/gamepad listeners for player & clone controls.
  };

  const WorldManager = {
    currentLevel: null,
    entities: [],
    clones: [],
    camera: { x: 0, y: 0 },
    // Phase 02+: manage platforms, hazards, player entity, and clone ghosts.
  };

  // ------------------------------------------------------------------------
  // 4. ENGINE STATE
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
    particles: [],
  };

  // ------------------------------------------------------------------------
  // 5. INITIALIZATION HELPERS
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

    ctx.imageSmoothingEnabled = true;
    engine.canvas = canvas;
    engine.ctx = ctx;
  }

  function createAmbientParticle(randomY = true) {
    return {
      x: Math.random() * CONFIG.canvasWidth,
      y: randomY ? Math.random() * CONFIG.canvasHeight : CONFIG.canvasHeight + 12,
      radius: 1 + Math.random() * 1.8,
      speedY: 10 + Math.random() * 20,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 6 + Math.random() * 14,
      alpha: 0.14 + Math.random() * 0.34,
      hue: Math.random() > 0.35 ? "cyan" : "teal",
    };
  }

  function initAmbientParticles() {
    engine.particles = Array.from(
      { length: CONFIG.ambientParticleCount },
      () => createAmbientParticle(true)
    );
  }

  // ------------------------------------------------------------------------
  // 6. UPDATE PIPELINE (Fixed Timestep)
  // ------------------------------------------------------------------------
  function update(dt) {
    engine.elapsedTime += dt;

    // Subtle upward motes to give visual feedback that the loop is alive.
    for (let i = 0; i < engine.particles.length; i += 1) {
      const p = engine.particles[i];
      p.y -= p.speedY * dt;
      if (p.y < -16) {
        engine.particles[i] = createAmbientParticle(false);
      }
    }

    // Future phases will dispatch state-specific update logic here:
    // if (engine.state === GameState.PLAYING) { updateWorld(dt); }
  }

  // ------------------------------------------------------------------------
  // 7. RENDERING SYSTEM
  // ------------------------------------------------------------------------
  function clearAndDrawBackdrop(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, palette.bgTop);
    bgGrad.addColorStop(0.52, palette.bgMid);
    bgGrad.addColorStop(1, palette.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical climbing-shaft highlight behind the title.
    const shaftGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 24, w * 0.5, h * 0.45, 360);
    shaftGrad.addColorStop(0, "rgba(56, 189, 248, 0.11)");
    shaftGrad.addColorStop(0.55, "rgba(45, 212, 191, 0.035)");
    shaftGrad.addColorStop(1, "rgba(10, 16, 26, 0)");
    ctx.fillStyle = shaftGrad;
    ctx.fillRect(0, 0, w, h);
  }

  function renderBlueprintGrid(ctx) {
    const { canvasWidth: w, canvasHeight: h, gridSize, palette } = CONFIG;
    const scrollOffset = (engine.elapsedTime * 12) % gridSize;

    ctx.save();
    ctx.lineWidth = 1;

    // Vertical grid lines
    for (let x = 0; x <= w; x += gridSize) {
      const isMajor = x % (gridSize * 4) === 0;
      ctx.strokeStyle = isMajor ? palette.gridMajor : palette.gridMinor;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
    }

    // Slowly ascending horizontal grid lines hinting at a vertical climber
    for (let y = -gridSize; y <= h + gridSize; y += gridSize) {
      const drawY = Math.floor(y - scrollOffset) + 0.5;
      const index = Math.round(y / gridSize);
      ctx.strokeStyle = index % 4 === 0 ? palette.gridMajor : palette.gridMinor;
      ctx.beginPath();
      ctx.moveTo(0, drawY);
      ctx.lineTo(w, drawY);
      ctx.stroke();
    }

    // Subtle side tower guide rails
    const railInset = 88;
    ctx.fillStyle = palette.shaftGlow;
    ctx.fillRect(railInset - 14, 0, 14, h);
    ctx.fillRect(w - railInset, 0, 14, h);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
    ctx.beginPath();
    ctx.moveTo(railInset + 0.5, 0);
    ctx.lineTo(railInset + 0.5, h);
    ctx.moveTo(w - railInset + 0.5, 0);
    ctx.lineTo(w - railInset + 0.5, h);
    ctx.stroke();

    ctx.restore();
  }

  function renderAmbientParticles(ctx) {
    ctx.save();
    for (const p of engine.particles) {
      const driftX = Math.sin(engine.elapsedTime * 1.1 + p.driftPhase) * p.driftAmp;
      ctx.fillStyle =
        p.hue === "cyan"
          ? `rgba(56, 189, 248, ${p.alpha.toFixed(3)})`
          : `rgba(45, 212, 191, ${p.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x + driftX, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderCornerBrackets(ctx) {
    const { canvasWidth: w, canvasHeight: h } = CONFIG;
    const pad = 22;
    const arm = 18;

    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
    ctx.lineWidth = 2;

    // Top-left
    ctx.beginPath();
    ctx.moveTo(pad, pad + arm);
    ctx.lineTo(pad, pad);
    ctx.lineTo(pad + arm, pad);
    // Top-right
    ctx.moveTo(w - pad - arm, pad);
    ctx.lineTo(w - pad, pad);
    ctx.lineTo(w - pad, pad + arm);
    // Bottom-left
    ctx.moveTo(pad, h - pad - arm);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(pad + arm, h - pad);
    // Bottom-right
    ctx.moveTo(w - pad - arm, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.lineTo(w - pad, h - pad - arm);
    ctx.stroke();
    ctx.restore();
  }

  function renderCloneEmblem(ctx, centerX, centerY) {
    // Minimal geometric emblem hinting at stacked climber echoes.
    const pulse = Math.sin(engine.elapsedTime * 2.2) * 2.5;
    ctx.save();
    ctx.translate(centerX, centerY);

    const echoes = [
      { x: -16, y: 12 - pulse * 0.5, alpha: 0.28, color: "45, 212, 191" },
      { x: -8, y: 6 - pulse * 0.25, alpha: 0.5, color: "56, 189, 248" },
      { x: 0, y: 0, alpha: 0.95, color: "226, 232, 240" },
    ];

    for (const echo of echoes) {
      ctx.save();
      ctx.translate(echo.x, echo.y);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = `rgba(${echo.color}, ${echo.alpha})`;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(-11, -11, 22, 22);
      ctx.restore();
    }

    ctx.restore();
  }

  function renderTitleScreen(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;
    const centerX = w * 0.5;
    const pulse = 0.5 + 0.5 * Math.sin(engine.elapsedTime * 2.4);

    // Emblem above title
    renderCloneEmblem(ctx, centerX, 154);

    // Top phase label
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '600 12px "Consolas", "Courier New", monospace';
    ctx.fillStyle = palette.accentTeal;
    ctx.fillText(`${CONFIG.phase}  •  SYSTEM INITIALIZATION`, centerX, 206);

    // Main title with crisp layered glow
    ctx.font = '800 58px "Segoe UI", system-ui, -apple-system, sans-serif';
    ctx.shadowColor = palette.titleShadow;
    ctx.shadowBlur = 24 + pulse * 10;
    ctx.fillStyle = palette.titlePrimary;
    ctx.fillText(CONFIG.title, centerX, 266);

    // Reset shadow for sharp secondary elements
    ctx.shadowBlur = 0;

    // Stylized G0034 unit code badge
    const badgeW = 132;
    const badgeH = 30;
    const badgeX = centerX - badgeW * 0.5;
    const badgeY = 308;

    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.55 + pulse * 0.35).toFixed(3)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 16px "Consolas", "Courier New", monospace';
    ctx.fillStyle = palette.accentCyan;
    ctx.fillText(CONFIG.code, centerX, badgeY + badgeH * 0.5 + 1);

    // Accent divider line
    const lineHalf = 180;
    const divGrad = ctx.createLinearGradient(centerX - lineHalf, 0, centerX + lineHalf, 0);
    divGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
    divGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.65)");
    divGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(centerX - lineHalf, 368);
    ctx.lineTo(centerX + lineHalf, 368);
    ctx.stroke();

    // Subtitle / phase status
    ctx.font = '500 14px "Consolas", "Courier New", monospace';
    ctx.fillStyle = palette.textSecondary;
    ctx.fillText(CONFIG.subtitle, centerX, 398);

    // Subtle standby prompt (gameplay starts in future phases)
    const standbyAlpha = 0.45 + 0.45 * pulse;
    ctx.font = '600 12px "Consolas", "Courier New", monospace';
    ctx.fillStyle = `rgba(148, 163, 184, ${standbyAlpha.toFixed(3)})`;
    ctx.fillText("READY FOR PHASE 02 MODULES", centerX, 434);

    ctx.restore();
  }

  function renderTelemetryBar(ctx) {
    const { canvasWidth: w, canvasHeight: h, palette } = CONFIG;
    const topY = 44;
    const bottomY = h - 38;
    const pulse = 0.5 + 0.5 * Math.sin(engine.elapsedTime * 4);

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.font = '600 11px "Consolas", "Courier New", monospace';

    // Top-left live indicator
    ctx.fillStyle = `rgba(52, 211, 153, ${(0.65 + pulse * 0.35).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(46, topY, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = palette.textSecondary;
    ctx.fillText("LOOP ACTIVE", 58, topY + 0.5);

    // Top-right build code
    ctx.textAlign = "right";
    ctx.fillStyle = palette.textDim;
    ctx.fillText(`BUILD ${CONFIG.code}-P01`, w - 42, topY + 0.5);

    // Subtle bottom rule
    ctx.strokeStyle = palette.frameRule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(42, bottomY - 18);
    ctx.lineTo(w - 42, bottomY - 18);
    ctx.stroke();

    // Bottom telemetry
    ctx.textAlign = "left";
    ctx.fillStyle = palette.textDim;
    ctx.fillText(`CANVAS ${w}x${h}  |  FIXED STEP 60HZ`, 42, bottomY);

    ctx.textAlign = "right";
    ctx.fillStyle = palette.textSecondary;
    ctx.fillText(`FPS ${engine.fps}  |  TIME ${engine.elapsedTime.toFixed(1)}s`, w - 42, bottomY);

    ctx.restore();
  }

  function render(ctx) {
    clearAndDrawBackdrop(ctx);
    renderBlueprintGrid(ctx);
    renderAmbientParticles(ctx);
    renderCornerBrackets(ctx);

    if (engine.state === GameState.TITLE) {
      renderTitleScreen(ctx);
    }

    renderTelemetryBar(ctx);
  }

  // ------------------------------------------------------------------------
  // 8. GAME LOOP LIFECYCLE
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
  // 9. BOOTSTRAP
  // ------------------------------------------------------------------------
  function init() {
    initCanvas();
    initAmbientParticles();
    engine.state = GameState.TITLE;

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Expose a minimal namespace for inspection and future phase modules.
    window.CloneClimber = {
      CONFIG,
      GameState,
      engine,
      assets: AssetManager,
      input: InputManager,
      world: WorldManager,
      start: startGameLoop,
      stop: stopGameLoop,
    };

    // Perform an initial synchronous draw before the first rAF tick.
    render(engine.ctx);
    startGameLoop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
