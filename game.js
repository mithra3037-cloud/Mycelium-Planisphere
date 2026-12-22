(() => {
  "use strict";

  // Canvas & rendering context
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  // Basic game state variables
  const state = {
    mode: "playing", // "title" | "playing" | "paused"
    running: true,
    width: 0,
    height: 0,
    dpr: 1,
    centerX: 0,
    centerY: 0,
    radius: 0,
    elapsedTime: 0,
    deltaTime: 0,
    lastTimestamp: 0,
    rotationAngle: 0,
    fps: 60,
    pointer: {
      x: 0,
      y: 0,
      active: false,
    },
  };

  /**
   * Initialize and resize the canvas to match the viewport and device pixel ratio.
   */
  function resizeCanvas() {
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;

    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;

    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    state.centerX = state.width / 2;
    state.centerY = state.height / 2;
    state.radius = Math.min(state.width, state.height) * 0.36;
  }

  /**
   * Attach window and pointer event listeners.
   */
  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);

    canvas.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      state.pointer.x = event.clientX - rect.left;
      state.pointer.y = event.clientY - rect.top;
      state.pointer.active = true;
    });

    canvas.addEventListener("pointerleave", () => {
      state.pointer.active = false;
    });
  }

  /**
   * Update game state for the current frame.
   * @param {number} dt - Delta time in seconds.
   */
  function update(dt) {
    state.elapsedTime += dt;
    state.rotationAngle += dt * 0.08; // Gentle planisphere rotation
    if (dt > 0) {
      const instantFps = 1 / dt;
      state.fps = state.fps * 0.9 + instantFps * 0.1;
    }
  }

  /**
   * Clear canvas and draw deep atmospheric background.
   */
  function drawBackground() {
    const gradient = ctx.createRadialGradient(
      state.centerX,
      state.centerY,
      state.radius * 0.08,
      state.centerX,
      state.centerY,
      Math.max(state.width, state.height) * 0.72
    );
    gradient.addColorStop(0, "#102126");
    gradient.addColorStop(0.55, "#091117");
    gradient.addColorStop(1, "#05080c");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, state.width, state.height);
  }

  /**
   * Draw the circular planisphere frame and faint degree ticks.
   */
  function drawPlanisphereFrame() {
    const { centerX, centerY, radius, rotationAngle } = state;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotationAngle);

    // Outer boundary ring
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(122, 229, 191, 0.35)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner guide ring
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.65, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(122, 229, 191, 0.14)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 8]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Degree tick marks around the rim
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const innerR = radius - (isMajor ? 10 : 5);
      const outerR = radius;

      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * innerR, Math.sin(angle) * innerR);
      ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
      ctx.strokeStyle = isMajor
        ? "rgba(166, 244, 212, 0.45)"
        : "rgba(166, 244, 212, 0.18)";
      ctx.lineWidth = isMajor ? 1.5 : 1;
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * Draw the gently pulsing core spore at the center of the planisphere.
   */
  function drawCenterCore() {
    const { centerX, centerY, elapsedTime } = state;
    const pulse = 1 + Math.sin(elapsedTime * 2.2) * 0.14;
    const coreRadius = 7 * pulse;

    const glow = ctx.createRadialGradient(
      centerX,
      centerY,
      1,
      centerX,
      centerY,
      coreRadius * 4.2
    );
    glow.addColorStop(0, "rgba(167, 255, 220, 0.9)");
    glow.addColorStop(0.35, "rgba(72, 209, 178, 0.35)");
    glow.addColorStop(1, "rgba(72, 209, 178, 0)");

    ctx.beginPath();
    ctx.arc(centerX, centerY, coreRadius * 4.2, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#c9ffea";
    ctx.fill();
  }

  /**
   * Draw minimal title and status overlay on the canvas.
   */
  function drawHUD() {
    ctx.save();
    ctx.fillStyle = "rgba(216, 243, 220, 0.85)";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Mycelium Planisphere", 20, 18);

    ctx.fillStyle = "rgba(166, 244, 212, 0.45)";
    ctx.font = "400 12px system-ui, -apple-system, sans-serif";
    ctx.fillText(`FPS: ${Math.round(state.fps)}`, 20, 42);
    ctx.restore();
  }

  /**
   * Main render pipeline.
   */
  function render() {
    drawBackground();
    drawPlanisphereFrame();
    drawCenterCore();
    drawHUD();
  }

  /**
   * Continuous game loop powered by requestAnimationFrame().
   * @param {number} timestamp - High-resolution timestamp in milliseconds.
   */
  function gameLoop(timestamp) {
    if (!state.running) return;

    if (state.lastTimestamp === 0) {
      state.lastTimestamp = timestamp;
    }

    // Clamp delta time to avoid huge jumps after tab switching
    state.deltaTime = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
    state.lastTimestamp = timestamp;

    update(state.deltaTime);
    render();

    requestAnimationFrame(gameLoop);
  }

  /**
   * Initialize the application and start the game loop.
   */
  function init() {
    resizeCanvas();
    bindEvents();
    requestAnimationFrame(gameLoop);
  }

  init();
})();
