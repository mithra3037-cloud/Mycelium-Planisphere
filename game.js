(() => {
  "use strict";

  // Canvas & rendering context
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const titleScreen = document.getElementById("titleScreen");
  const gameScreen = document.getElementById("gameScreen");
  const levelTitle = document.getElementById("levelTitle");
  const levelDescription = document.getElementById("levelDescription");
  const levelObjective = document.getElementById("levelObjective");
  const constellationInstructions = document.querySelector(".constellation-instructions");
  const interactionStatus = document.getElementById("interactionStatus");
  const portalStatus = document.getElementById("portalStatus");
  const levelCompletionStatus = document.getElementById("levelCompletionStatus");
  const dualObjectiveStatus = document.getElementById("dualObjectiveStatus");
  const resultOverlay = document.getElementById("resultOverlay");
  const resultEyebrow = document.getElementById("resultEyebrow");
  const resultTitle = document.getElementById("resultTitle");
  const resultMessage = document.getElementById("resultMessage");
  const restartButton = document.getElementById("restartButton");
  const resultLevelSelectButton = document.getElementById("resultLevelSelectButton");
  const tutorialGuide = document.getElementById("tutorialGuide");
  const tutorialStepLabel = document.getElementById("tutorialStepLabel");
  const tutorialInstruction = document.getElementById("tutorialInstruction");
  const moveBudgetStatus = document.getElementById("moveBudgetStatus");
  const spinControls = document.querySelector(".spin-controls");
  const spinHint = document.querySelector(".spin-hint");
  const spinButtons = [
    document.getElementById("spinLeftButton"),
    document.getElementById("spinRightButton"),
  ];

  const sporeNodes = [
    { x: 0.2, y: 0.52 },
    { x: 0.4, y: 0.38 },
    { x: 0.56, y: 0.65 },
    { x: 0.82, y: 0.82 },
  ];

  const hyphaeRoutes = [
    { from: 0, to: 1, curve: [0.2, 0.52, 0.28, 0.5, 0.32, 0.4, 0.4, 0.38] },
    { from: 1, to: 2, curve: [0.4, 0.38, 0.48, 0.31, 0.51, 0.49, 0.56, 0.65] },
    { from: 2, to: 3, curve: [0.56, 0.65, 0.65, 0.72, 0.72, 0.82, 0.82, 0.82] },
  ];

  const dormantSporeDefinitions = [
    {
      name: "Spore barrier 1",
      x: 0.36,
      y: 0.57,
      routeIndex: 0,
      interactionRadius: 0.065,
      cycleDuration: 11,
      activeDuration: 3,
      phaseOffset: 0,
      branch: [0.3, 0.45, 0.31, 0.5, 0.34, 0.54, 0.36, 0.57],
    },
    {
      name: "Spore barrier 2",
      x: 0.51,
      y: 0.55,
      routeIndex: 1,
      interactionRadius: 0.065,
      cycleDuration: 14,
      activeDuration: 3,
      phaseOffset: 1,
      branch: [0.49, 0.44, 0.53, 0.47, 0.49, 0.52, 0.51, 0.55],
    },
    {
      name: "Spore barrier 3",
      x: 0.7,
      y: 0.88,
      routeIndex: 2,
      interactionRadius: 0.065,
      cycleDuration: 16,
      activeDuration: 3.5,
      phaseOffset: 0.5,
      branch: [0.68, 0.76, 0.7, 0.79, 0.69, 0.84, 0.7, 0.88],
    },
  ];

  const constellationTargets = [
    {
      name: "The Arc",
      color: "#a7f2c4",
      rotation: 0.98,
      requiredRoutes: [0],
      routeLabel: "Spores 1–2",
      stars: [
        { x: 0.08, y: 0.74 },
        { x: 0.28, y: 0.36 },
        { x: 0.5, y: 0.16 },
        { x: 0.72, y: 0.36 },
        { x: 0.92, y: 0.74 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [3, 4]],
    },
    {
      name: "The Crown",
      color: "#b6e7ff",
      rotation: 1.96,
      requiredRoutes: [1],
      routeLabel: "Spores 2–3",
      stars: [
        { x: 0.08, y: 0.72 },
        { x: 0.28, y: 0.32 },
        { x: 0.5, y: 0.62 },
        { x: 0.72, y: 0.24 },
        { x: 0.92, y: 0.68 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 3]],
    },
    {
      name: "The Root",
      color: "#d2c1ff",
      rotation: 2.94,
      requiredRoutes: [2],
      routeLabel: "Spores 3–4",
      stars: [
        { x: 0.12, y: 0.2 },
        { x: 0.4, y: 0.34 },
        { x: 0.65, y: 0.18 },
        { x: 0.88, y: 0.42 },
        { x: 0.44, y: 0.64 },
        { x: 0.44, y: 0.9 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5]],
    },
  ];

  const decorativeHyphae = [
    [0.4, 0.38, 0.37, 0.27, 0.27, 0.25, 0.22, 0.2],
    [0.56, 0.65, 0.52, 0.8, 0.4, 0.82, 0.35, 0.91],
    [0.82, 0.82, 0.86, 0.82, 0.91, 0.93, 0.96, 0.92],
  ];

  const deepRootNodes = [
    { x: 0.12, y: 0.36 },
    { x: 0.3, y: 0.19 },
    { x: 0.5, y: 0.35 },
    { x: 0.7, y: 0.19 },
    { x: 0.88, y: 0.36 },
    { x: 0.3, y: 0.69 },
    { x: 0.5, y: 0.82 },
    { x: 0.7, y: 0.69 },
    { x: 0.88, y: 0.86 },
  ];

  const deepRootRoutes = [
    { from: 0, to: 1, curve: [0.12, 0.36, 0.16, 0.23, 0.23, 0.16, 0.3, 0.19] },
    { from: 1, to: 2, curve: [0.3, 0.19, 0.37, 0.31, 0.42, 0.25, 0.5, 0.35] },
    { from: 2, to: 3, curve: [0.5, 0.35, 0.55, 0.23, 0.63, 0.15, 0.7, 0.19] },
    { from: 3, to: 4, curve: [0.7, 0.19, 0.77, 0.24, 0.82, 0.32, 0.88, 0.36] },
    { from: 0, to: 5, curve: [0.12, 0.36, 0.18, 0.48, 0.23, 0.66, 0.3, 0.69] },
    { from: 5, to: 6, curve: [0.3, 0.69, 0.37, 0.62, 0.43, 0.8, 0.5, 0.82] },
    { from: 6, to: 7, curve: [0.5, 0.82, 0.57, 0.79, 0.63, 0.62, 0.7, 0.69] },
    { from: 7, to: 4, curve: [0.7, 0.69, 0.8, 0.6, 0.78, 0.43, 0.88, 0.36] },
    { from: 2, to: 6, curve: [0.5, 0.35, 0.46, 0.49, 0.53, 0.63, 0.5, 0.82] },
    { from: 4, to: 8, curve: [0.88, 0.36, 0.97, 0.49, 0.98, 0.72, 0.88, 0.86] },
    { from: 6, to: 8, curve: [0.5, 0.82, 0.61, 0.91, 0.77, 0.91, 0.88, 0.86] },
  ];

  const deepRootSporeDefinitions = [
    {
      name: "Deep spore 1",
      x: 0.4,
      y: 0.26,
      routeIndex: 1,
      interactionRadius: 0.052,
      cycleDuration: 10,
      activeDuration: 4,
      phaseOffset: 1,
      branch: [0.35, 0.2, 0.37, 0.24, 0.39, 0.25, 0.4, 0.26],
    },
    {
      name: "Deep spore 2",
      x: 0.4,
      y: 0.75,
      routeIndex: 5,
      interactionRadius: 0.052,
      cycleDuration: 12,
      activeDuration: 4.5,
      phaseOffset: 2,
      branch: [0.34, 0.68, 0.37, 0.7, 0.38, 0.73, 0.4, 0.75],
    },
    {
      name: "Deep spore 3",
      x: 0.56,
      y: 0.55,
      routeIndex: 8,
      interactionRadius: 0.052,
      cycleDuration: 14,
      activeDuration: 5,
      phaseOffset: 0.5,
      branch: [0.51, 0.4, 0.55, 0.43, 0.54, 0.5, 0.56, 0.55],
    },
    {
      name: "Deep spore 4",
      x: 0.72,
      y: 0.81,
      routeIndex: 10,
      interactionRadius: 0.052,
      cycleDuration: 15,
      activeDuration: 5,
      phaseOffset: 3,
      branch: [0.63, 0.84, 0.66, 0.79, 0.7, 0.8, 0.72, 0.81],
    },
  ];

  const deepRootConstellations = [
    {
      name: "Split Crown",
      color: "#c9a8ff",
      rotation: 0.98,
      requiredRoutes: [0, 1, 2, 3],
      routeLabel: "Upper split",
      dualGroup: "Twin Lanes",
      stars: [
        { x: 0.06, y: 0.56 },
        { x: 0.18, y: 0.28 },
        { x: 0.36, y: 0.42 },
        { x: 0.5, y: 0.14 },
        { x: 0.64, y: 0.42 },
        { x: 0.82, y: 0.28 },
        { x: 0.94, y: 0.56 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [1, 5], [2, 4]],
    },
    {
      name: "Forked Root",
      color: "#8ecbff",
      rotation: 1.96,
      requiredRoutes: [4, 5, 6, 7],
      routeLabel: "Lower split",
      dualGroup: "Twin Lanes",
      stars: [
        { x: 0.08, y: 0.36 },
        { x: 0.22, y: 0.67 },
        { x: 0.38, y: 0.86 },
        { x: 0.5, y: 0.54 },
        { x: 0.62, y: 0.86 },
        { x: 0.78, y: 0.67 },
        { x: 0.92, y: 0.36 },
        { x: 0.5, y: 0.28 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [3, 7], [7, 0], [7, 6]],
    },
    {
      name: "Deep Braid",
      color: "#a6f0d1",
      rotation: 2.94,
      requiredRoutes: [8, 9, 10],
      routeLabel: "Root crossings",
      dualGroup: "Braid Crossing",
      stars: [
        { x: 0.1, y: 0.34 },
        { x: 0.27, y: 0.16 },
        { x: 0.48, y: 0.34 },
        { x: 0.72, y: 0.14 },
        { x: 0.9, y: 0.34 },
        { x: 0.82, y: 0.64 },
        { x: 0.62, y: 0.86 },
        { x: 0.38, y: 0.72 },
        { x: 0.48, y: 0.55 },
      ],
      connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [2, 8], [8, 6], [1, 8], [8, 5]],
    },
  ];

  const deepRootDecorativeHyphae = [
    [0.1, 0.2, 0.16, 0.11, 0.21, 0.28, 0.3, 0.19],
    [0.31, 0.42, 0.24, 0.51, 0.18, 0.58, 0.12, 0.7],
    [0.5, 0.15, 0.42, 0.05, 0.58, 0.08, 0.65, 0.22],
    [0.7, 0.4, 0.77, 0.51, 0.85, 0.49, 0.93, 0.57],
    [0.5, 0.88, 0.43, 0.98, 0.58, 0.98, 0.64, 0.84],
  ];

  const levels = {
    1: {
      title: "Level 1 — Forest Floor",
      description: "Learn to turn the planisphere and weave your first fungal paths.",
      objective: "Objective: match all three constellations and awaken the portal",
      patternInstructions: "Connect each spore pair; exact matches refund one move.",
      totalMoves: 12,
      positionTolerance: 0.035,
      dualPairs: [],
    },
    2: {
      title: "Level 2 — Deep Roots",
      description: "Navigate branching split lanes beneath the ancient roots.",
      objective: "Objective: reveal the braided constellations and awaken the portal",
      patternInstructions: "Weave each split lane before aligning its pattern; exact matches refund one move.",
      totalMoves: 10,
      positionTolerance: 0.022,
      dualPairs: [
        { name: "Twin Lanes", targets: ["Split Crown", "Forked Root"], routeLabel: "Upper + lower" },
        { name: "Braid Crossing", targets: ["Forked Root", "Deep Braid"], routeLabel: "Crossing lanes" },
      ],
    },
  };

  // Basic game state variables
  const state = {
    mode: "title", // "title" | "playing" | "paused"
    currentLevel: 1,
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
    wheelAngle: 0,
    spinDirection: 0,
    spinVelocity: 0,
    mouseSpinDirection: 0,
    selectedTargetName: "",
    totalMoves: 12,
    remainingMoves: 12,
    tutorialHasRotated: false,
    completedConstellations: new Set(),
    completedDualPairs: new Set(),
    levelComplete: false,
    result: null,
    portalState: "inactive",
    portalActivatedAt: 0,
    fps: 60,
    hoveredNode: -1,
    hoveredHazard: -1,
    selectedNode: -1,
    connectedRoutes: new Set(),
    dormantSpores: dormantSporeDefinitions.map((spore) => ({
      ...spore,
      phase: spore.phaseOffset,
      active: false,
    })),
    pointer: {
      x: 0,
      y: 0,
      active: false,
    },
  };

  const pressedSpinKeys = new Set();
  const pressedMouseSpinButtons = new Map();
  const spinKeyDirections = {
    ArrowLeft: -1,
    KeyA: -1,
    ArrowRight: 1,
    KeyD: 1,
  };

  const constellationTargetCards = new Map();

  class PlanisphereComponent {
    constructor({ x = 0.5, y = 0.5, radius, rotation = 0 }) {
      this.x = x;
      this.y = y;
      this.radius = radius;
      this.rotation = rotation;
    }

    update(dt, spinVelocity = 0) {
      this.rotation = (this.rotation + spinVelocity * dt) % (Math.PI * 2);
    }

    withTransform(ctx, width, height, draw) {
      ctx.save();
      try {
        ctx.translate(this.x * width, this.y * height);
        ctx.rotate(this.rotation);
        draw(this.radius * Math.min(width, height));
      } finally {
        ctx.restore();
      }
    }
  }

  class CircularPlanisphereArray extends PlanisphereComponent {
    constructor({
      rings,
      tickCount,
      majorEvery,
      ringTint = "147, 224, 190",
      majorTint = "179, 244, 211",
      minorTint = "143, 219, 183",
      ...options
    }) {
      super(options);
      this.rings = rings;
      this.tickCount = tickCount;
      this.majorEvery = majorEvery;
      this.ringTint = ringTint;
      this.majorTint = majorTint;
      this.minorTint = minorTint;
    }

    draw(ctx, width, height) {
      this.withTransform(ctx, width, height, (radius) => {
        ctx.strokeStyle = `rgba(${this.ringTint}, 0.22)`;
        ctx.lineWidth = 1;
        this.rings.forEach((ring) => {
          ctx.beginPath();
          ctx.arc(0, 0, radius * ring, 0, Math.PI * 2);
          ctx.stroke();
        });

        for (let index = 0; index < this.tickCount; index++) {
          const angle = (index / this.tickCount) * Math.PI * 2;
          const major = index % this.majorEvery === 0;
          const innerRadius = radius - (major ? 9 : 4);
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
          ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
          ctx.strokeStyle = major
            ? `rgba(${this.majorTint}, 0.38)`
            : `rgba(${this.minorTint}, 0.19)`;
          ctx.lineWidth = major ? 1.3 : 0.8;
          ctx.stroke();
        }
      });
    }
  }

  class StarWheelMask extends PlanisphereComponent {
    constructor({
      windows,
      fillColor = "rgba(20, 60, 53, 0.16)",
      strokeColor = "rgba(149, 232, 194, 0.2)",
      ...options
    }) {
      super(options);
      this.windows = windows;
      this.fillColor = fillColor;
      this.strokeColor = strokeColor;
    }

    draw(ctx, width, height) {
      this.withTransform(ctx, width, height, (radius) => {
        this.windows.forEach((window) => {
          ctx.beginPath();
          ctx.arc(0, 0, radius * window.outer, window.start, window.end);
          ctx.arc(0, 0, radius * window.inner, window.end, window.start, true);
          ctx.closePath();
          ctx.fillStyle = this.fillColor;
          ctx.fill();
          ctx.strokeStyle = this.strokeColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      });
    }
  }

  class ConstellationMarker extends PlanisphereComponent {
    constructor({ constellations, color = "rgba(183, 245, 212, 0.38)", ...options }) {
      super(options);
      this.constellations = constellations;
      this.color = color;
    }

    draw(ctx, width, height) {
      this.withTransform(ctx, width, height, (radius) => {
        this.constellations.forEach((constellation) => {
          ctx.beginPath();
          constellation.forEach(([x, y], index) => {
            const pointX = x * radius;
            const pointY = y * radius;
            if (index === 0) {
              ctx.moveTo(pointX, pointY);
            } else {
              ctx.lineTo(pointX, pointY);
            }
          });
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 1;
          ctx.stroke();

          constellation.forEach(([x, y], index) => {
            const pointX = x * radius;
            const pointY = y * radius;
            const starRadius = index === 0 ? 3.5 : 2.5;
            ctx.beginPath();
            ctx.arc(pointX, pointY, starRadius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(213, 255, 228, 0.82)";
            ctx.shadowColor = "#8ce8b8";
            ctx.shadowBlur = 7;
            ctx.fill();
            ctx.shadowBlur = 0;
          });
        });
      });
    }
  }

  class StarPositionIndicator extends PlanisphereComponent {
    draw(ctx, width, height) {
      this.withTransform(ctx, width, height, (radius) => {
        const position = radius * 0.96;
        ctx.beginPath();
        ctx.moveTo(radius * 0.78, 0);
        ctx.lineTo(radius * 1.04, 0);
        ctx.strokeStyle = "rgba(191, 255, 218, 0.7)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(position + 7, 0);
        ctx.lineTo(position, 4);
        ctx.lineTo(position - 7, 0);
        ctx.lineTo(position, -4);
        ctx.closePath();
        ctx.fillStyle = "#caffdf";
        ctx.shadowColor = "#83eeb1";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    }
  }

  const planisphereComponents = [
    new StarWheelMask({
      radius: 0.36,
      windows: [
        { inner: 0.48, outer: 0.94, start: -2.5, end: -1.95 },
        { inner: 0.48, outer: 0.94, start: 0.15, end: 0.72 },
        { inner: 0.48, outer: 0.94, start: 2.3, end: 2.75 },
      ],
    }),
    new CircularPlanisphereArray({
      radius: 0.36,
      rings: [0.52, 0.78, 1],
      tickCount: 48,
      majorEvery: 4,
    }),
    new CircularPlanisphereArray({
      radius: 0.22,
      rings: [0.52, 1],
      tickCount: 24,
      majorEvery: 3,
    }),
    new ConstellationMarker({
      radius: 0.32,
      constellations: [
        [[-0.72, -0.1], [-0.42, -0.32], [-0.16, -0.26], [0.08, -0.51]],
        [[0.38, 0.16], [0.61, 0.31], [0.48, 0.58], [0.73, 0.7]],
      ],
    }),
    new StarPositionIndicator({
      radius: 0.36,
      rotation: -Math.PI / 2,
    }),
    new StarPositionIndicator({
      radius: 0.36,
      rotation: 0.55,
    }),
    new StarPositionIndicator({
      radius: 0.36,
      rotation: 2.45,
    }),
  ];

  function getPlanisphereLines(target) {
    return target.connections.map(([fromIndex, toIndex]) =>
      [fromIndex, toIndex].map((starIndex) => {
        const star = target.stars[starIndex];
        return [(star.x - 0.5) * 1.4, (star.y - 0.5) * 1.4];
      })
    );
  }

  const deepRootPlanisphereComponents = [
    new StarWheelMask({
      radius: 0.37,
      fillColor: "rgba(60, 40, 92, 0.2)",
      strokeColor: "rgba(193, 160, 255, 0.34)",
      windows: [
        { inner: 0.42, outer: 0.95, start: -2.7, end: -2.2 },
        { inner: 0.42, outer: 0.95, start: -0.5, end: 0.05 },
        { inner: 0.42, outer: 0.95, start: 1.15, end: 1.7 },
        { inner: 0.42, outer: 0.95, start: 2.65, end: 3.1 },
      ],
      rotation: 0.16,
    }),
    new StarWheelMask({
      radius: 0.28,
      fillColor: "rgba(35, 63, 104, 0.2)",
      strokeColor: "rgba(139, 196, 255, 0.34)",
      windows: [
        { inner: 0.38, outer: 0.96, start: -2.3, end: -1.75 },
        { inner: 0.38, outer: 0.96, start: -0.15, end: 0.4 },
        { inner: 0.38, outer: 0.96, start: 1.95, end: 2.5 },
      ],
      rotation: -0.22,
    }),
    new CircularPlanisphereArray({
      radius: 0.37,
      rings: [0.34, 0.5, 0.68, 0.84, 1],
      tickCount: 72,
      majorEvery: 6,
      ringTint: "190, 165, 255",
      majorTint: "218, 204, 255",
      minorTint: "164, 141, 226",
    }),
    new CircularPlanisphereArray({
      radius: 0.28,
      rings: [0.42, 0.7, 1],
      tickCount: 48,
      majorEvery: 4,
      ringTint: "136, 195, 255",
      majorTint: "197, 225, 255",
      minorTint: "127, 176, 226",
      rotation: 0.22,
    }),
    new CircularPlanisphereArray({
      radius: 0.17,
      rings: [0.5, 1],
      tickCount: 36,
      majorEvery: 3,
      ringTint: "169, 238, 224",
      majorTint: "208, 255, 244",
      minorTint: "139, 206, 193",
      rotation: -0.14,
    }),
    ...deepRootConstellations.map((target) => new ConstellationMarker({
      radius: 0.36,
      constellations: getPlanisphereLines(target),
      color: `${target.color}88`,
    })),
    new StarPositionIndicator({ radius: 0.37, rotation: -Math.PI / 2 }),
    new StarPositionIndicator({ radius: 0.37, rotation: 0.55 }),
    new StarPositionIndicator({ radius: 0.37, rotation: 2.45 }),
  ];

  const levelConfigurations = {
    1: {
      nodes: sporeNodes,
      routes: hyphaeRoutes,
      sporeDefinitions: dormantSporeDefinitions,
      targets: constellationTargets,
      decorativeHyphae,
      planisphereComponents,
      wheelBaseRotations: planisphereComponents.map((component) => component.rotation),
      totalMoves: 12,
      positionTolerance: 0.035,
      dualPairs: [],
    },
    2: {
      nodes: deepRootNodes,
      routes: deepRootRoutes,
      sporeDefinitions: deepRootSporeDefinitions,
      targets: deepRootConstellations,
      decorativeHyphae: deepRootDecorativeHyphae,
      planisphereComponents: deepRootPlanisphereComponents,
      wheelBaseRotations: deepRootPlanisphereComponents.map((component) => component.rotation),
      totalMoves: 10,
      positionTolerance: 0.022,
      dualPairs: [
        { name: "Twin Lanes", targets: ["Split Crown", "Forked Root"], routeLabel: "Upper + lower" },
        { name: "Braid Crossing", targets: ["Forked Root", "Deep Braid"], routeLabel: "Crossing lanes" },
      ],
    },
  };

  let activeLevelData = levelConfigurations[1];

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

    document.getElementById("startGameButton").addEventListener("click", () => {
      startLevel(1);
    });

    document.querySelectorAll("[data-level]").forEach((button) => {
      button.addEventListener("click", () => {
        startLevel(Number(button.dataset.level));
      });
    });

    document.getElementById("backToMenuButton").addEventListener("click", showTitleScreen);
    restartButton.addEventListener("click", () => startLevel(state.currentLevel));
    resultLevelSelectButton.addEventListener("click", showTitleScreen);
    resultOverlay.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      if (event.shiftKey && event.target === restartButton) {
        event.preventDefault();
        resultLevelSelectButton.focus();
      } else if (!event.shiftKey && event.target === resultLevelSelectButton) {
        event.preventDefault();
        restartButton.focus();
      }
    });
    bindSpinButton(document.getElementById("spinLeftButton"), -1);
    bindSpinButton(document.getElementById("spinRightButton"), 1);

    window.addEventListener("keydown", (event) => {
      if (
        state.mode !== "playing" ||
        state.result ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) return;
      if (event.code === "Escape") {
        event.preventDefault();
        cancelSelections();
        return;
      }
      if (spinKeyDirections[event.code]) {
        event.preventDefault();
        if (event.repeat || pressedSpinKeys.has(event.code)) return;
        if (!useMove()) return;
        pressedSpinKeys.add(event.code);
        updateSpinDirection();
        return;
      }

      if (event.repeat || !/^[1-9]$/.test(event.key)) return;
      const nodeIndex = Number(event.key) - 1;
      if (nodeIndex >= activeLevelData.nodes.length) return;
      event.preventDefault();
      selectSporeNode(nodeIndex);
    });

    window.addEventListener("keyup", (event) => {
      if (!pressedSpinKeys.delete(event.code)) return;
      updateSpinDirection();
    });

    window.addEventListener("blur", () => {
      pressedSpinKeys.clear();
      pressedMouseSpinButtons.clear();
      state.spinDirection = 0;
      state.mouseSpinDirection = 0;
    });

    canvas.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      state.pointer.x = event.clientX - rect.left;
      state.pointer.y = event.clientY - rect.top;
      state.pointer.active = true;
      state.hoveredNode = findSporeNode(state.pointer.x, state.pointer.y);
      state.hoveredHazard = findDormantSpore(state.pointer.x, state.pointer.y);
      canvas.style.cursor = state.hoveredNode >= 0 || state.hoveredHazard >= 0
        ? "pointer"
        : "crosshair";
    });

    canvas.addEventListener("pointerdown", (event) => {
      if (state.mode !== "playing") return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (!event.isPrimary) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const hazardIndex = findDormantSpore(x, y);
      if (hazardIndex >= 0) {
        const hazard = state.dormantSpores[hazardIndex];
        interactionStatus.textContent = hazard.active
          ? `${hazard.name} is active and blocks pathway ${hazard.routeIndex + 1}.`
          : `${hazard.name} is dormant; pathway ${hazard.routeIndex + 1} is open.`;
        return;
      }

      const nodeIndex = findSporeNode(x, y);
      if (nodeIndex >= 0) selectSporeNode(nodeIndex);
    });

    canvas.addEventListener("pointerleave", () => {
      state.pointer.active = false;
      state.hoveredNode = -1;
      state.hoveredHazard = -1;
      canvas.style.cursor = "crosshair";
    });
  }

  function renderConstellationTargets() {
    const targetList = document.getElementById("constellationTargetList");
    const svgNamespace = "http://www.w3.org/2000/svg";

    targetList.textContent = "";
    constellationTargetCards.clear();
    activeLevelData.targets.forEach((target) => {
      const card = document.createElement("article");
      card.className = "constellation-target";

      const diagram = document.createElementNS(svgNamespace, "svg");
      diagram.setAttribute("viewBox", "0 0 100 72");
      diagram.setAttribute("aria-hidden", "true");
      diagram.setAttribute("focusable", "false");

      target.connections.forEach(([fromIndex, toIndex]) => {
        const from = target.stars[fromIndex];
        const to = target.stars[toIndex];
        const line = document.createElementNS(svgNamespace, "line");
        line.setAttribute("x1", String(8 + from.x * 84));
        line.setAttribute("y1", String(7 + from.y * 58));
        line.setAttribute("x2", String(8 + to.x * 84));
        line.setAttribute("y2", String(7 + to.y * 58));
        line.setAttribute("stroke", target.color);
        line.setAttribute("stroke-opacity", "0.58");
        line.setAttribute("stroke-width", "1.8");
        line.setAttribute("stroke-linecap", "round");
        diagram.append(line);
      });

      target.stars.forEach((star, index) => {
        const x = 8 + star.x * 84;
        const y = 7 + star.y * 58;
        const halo = document.createElementNS(svgNamespace, "circle");
        halo.setAttribute("cx", String(x));
        halo.setAttribute("cy", String(y));
        halo.setAttribute("r", index === 0 ? "5.5" : "4.5");
        halo.setAttribute("fill", target.color);
        halo.setAttribute("fill-opacity", "0.2");
        diagram.append(halo);

        const starPoint = document.createElementNS(svgNamespace, "circle");
        starPoint.setAttribute("cx", String(x));
        starPoint.setAttribute("cy", String(y));
        starPoint.setAttribute("r", index === 0 ? "2.4" : "1.8");
        starPoint.setAttribute("fill", "#effff4");
        starPoint.setAttribute("stroke", target.color);
        starPoint.setAttribute("stroke-width", "1");
        diagram.append(starPoint);
      });

      const name = document.createElement("span");
      name.className = "constellation-name";
      name.textContent = target.name;
      const route = document.createElement("span");
      route.className = "constellation-route";
      route.textContent = target.routeLabel;
      if (target.dualGroup) {
        card.dataset.dualTarget = "true";
        route.textContent = `Dual • ${target.routeLabel}`;
      }
      const status = document.createElement("span");
      status.className = "constellation-status";
      status.textContent = "Misaligned";
      card.dataset.state = "misaligned";
      card.append(diagram, name, route, status);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute(
        "aria-label",
        `Select ${target.name}, ${target.routeLabel}`
      );
      card.addEventListener("click", () => selectConstellationTarget(target.name));
      card.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        selectConstellationTarget(target.name);
      });
      targetList.append(card);
      constellationTargetCards.set(target.name, { card, status });
    });
  }

  function getRotatedTargetStar(star, angle) {
    const scale = state.radius * 1.4;
    const x = (star.x - 0.5) * scale;
    const y = (star.y - 0.5) * scale;
    return {
      x: state.centerX + x * Math.cos(angle) - y * Math.sin(angle),
      y: state.centerY + x * Math.sin(angle) + y * Math.cos(angle),
    };
  }

  function getTargetPositionError(target) {
    return Math.max(...target.stars.map((star) => {
      const current = getRotatedTargetStar(star, state.wheelAngle);
      const expected = getRotatedTargetStar(star, target.rotation);
      return Math.hypot(current.x - expected.x, current.y - expected.y);
    }));
  }

  function getActiveConstellationTarget() {
    if (state.selectedTargetName) {
      const selected = activeLevelData.targets.find((target) =>
        target.name === state.selectedTargetName &&
        !state.completedConstellations.has(target.name)
      );
      if (selected) return selected;
    }
    return activeLevelData.targets.find((target) =>
      !state.completedConstellations.has(target.name)
    );
  }

  function selectConstellationTarget(targetName) {
    if (state.mode !== "playing" || state.result) return;
    const target = activeLevelData.targets.find((item) => item.name === targetName);
    if (!target) return;
    state.selectedTargetName = targetName;
    interactionStatus.textContent = state.completedConstellations.has(targetName)
      ? `${targetName} is complete and remains revealed.`
      : `${targetName} selected. Follow its dotted outlines and rotate the star-wheel.`;
  }

  function updateDualObjectiveStatus() {
    if (state.currentLevel !== 2) {
      dualObjectiveStatus.hidden = true;
      dualObjectiveStatus.textContent = "";
      return;
    }

    activeLevelData.dualPairs.forEach((pair) => {
      const revealed = pair.targets.every((name) =>
        state.completedConstellations.has(name)
      );
      if (revealed) state.completedDualPairs.add(pair.name);
    });

    const completedPairs = state.completedDualPairs.size;
    const totalPairs = activeLevelData.dualPairs.length;
    dualObjectiveStatus.hidden = false;
    dualObjectiveStatus.dataset.state =
      completedPairs === totalPairs ? "complete" : "active";
    dualObjectiveStatus.textContent =
      `Dual objectives ${completedPairs}/${totalPairs} · ` +
      (completedPairs === totalPairs
        ? "all paired lanes revealed"
        : activeLevelData.dualPairs
          .filter((pair) => !state.completedDualPairs.has(pair.name))
          .map((pair) => pair.name)
          .join(" + "));
  }

  function updateConstellationValidation() {
    if (state.result) return;

    let completedCount = 0;
    const positionTolerance = Math.max(
      3,
      state.radius * activeLevelData.positionTolerance
    );
    const nearTolerance = state.radius * 0.16;
    const activeTarget = getActiveConstellationTarget();

    activeLevelData.targets.forEach((target) => {
      const positionError = getTargetPositionError(target);
      const starsAligned = positionError <= positionTolerance;
      const routeBlocked = target.requiredRoutes.some(isRouteBlocked);
      const routeConnected = !routeBlocked && target.requiredRoutes.every((routeIndex) =>
        state.connectedRoutes.has(routeIndex)
      );
      const complete = starsAligned && routeConnected;

      if (complete && !state.completedConstellations.has(target.name)) {
        state.completedConstellations.add(target.name);
        state.remainingMoves = Math.min(state.totalMoves, state.remainingMoves + 1);
        updateMoveBudgetDisplay();
        const tutorialComplete = state.currentLevel === 1 && target.name === "The Arc";
        updateTutorialGuide();
        if (tutorialComplete) {
          interactionStatus.textContent =
            `${target.name} matched! 1 move refunded. Tutorial complete; spore barriers now cycle.`;
        } else if (state.currentLevel === 2) {
          interactionStatus.textContent =
            `${target.name} matched! 1 move refunded. Dual-lane objective updated.`;
        } else {
          interactionStatus.textContent = `${target.name} matched! 1 move refunded.`;
        }
      }

      const isComplete = state.completedConstellations.has(target.name);
      if (isComplete) completedCount++;

      let visualState = "misaligned";
      let label = "Misaligned";
      if (isComplete) {
        visualState = "complete";
        label = "Complete";
      } else if (routeBlocked) {
        visualState = "path-blocked";
        label = "Wait for spore";
      } else if (starsAligned) {
        visualState = "stars-aligned";
        label = "Connect path";
      } else if (positionError <= nearTolerance) {
        visualState = "nearly-aligned";
        label = "Almost aligned";
      } else if (routeConnected) {
        visualState = "route-ready";
        label = "Rotate wheel";
      } else {
        label = "Grow path";
      }

      const card = constellationTargetCards.get(target.name);
      if (card.card.dataset.state !== visualState) {
        card.card.dataset.state = visualState;
      }
      const isActive = target === activeTarget;
      if (card.card.dataset.active !== String(isActive)) {
        card.card.dataset.active = String(isActive);
      }
      if (card.status.textContent !== label) {
        card.status.textContent = label;
      }
    });

    const progress = `${completedCount}/${activeLevelData.targets.length} complete`;
    const progressElement = document.getElementById("constellationProgress");
    if (progressElement.textContent !== progress) {
      progressElement.textContent = progress;
    }

    updateDualObjectiveStatus();
    const dualObjectivesComplete =
      state.currentLevel !== 2 ||
      (
        activeLevelData.dualPairs.length > 0 &&
        state.completedDualPairs.size === activeLevelData.dualPairs.length
      );

    if (
      completedCount === activeLevelData.targets.length &&
      dualObjectivesComplete &&
      state.portalState === "inactive"
    ) {
      state.portalState = "activated";
      state.portalActivatedAt = state.elapsedTime;
      state.levelComplete = true;
      portalStatus.dataset.state = state.portalState;
      portalStatus.textContent = "Sky portal activated!";
      levelCompletionStatus.hidden = false;
      levelCompletionStatus.textContent =
        state.currentLevel === 2
          ? `Level 2 complete! Both dual-lane objectives are revealed.`
          : `Level ${state.currentLevel} complete! All three constellations are aligned.`;
      interactionStatus.textContent =
        `Level ${state.currentLevel} complete. The sky portal is open.`;
      showResult("win");
    }
  }

  function showResult(result) {
    if (state.result) return;

    state.result = result;
    pressedSpinKeys.clear();
    pressedMouseSpinButtons.clear();
    state.spinDirection = 0;
    state.mouseSpinDirection = 0;
    state.spinVelocity = 0;

    const won = result === "win";
    resultEyebrow.textContent = won ? "Expedition complete" : "Try again";
    resultTitle.textContent = won ? "Portal awakened!" : "Out of moves";
    resultMessage.textContent = won
      ? state.currentLevel === 2
        ? "Both dual-lane objectives are revealed and the sky portal is open."
        : "All three constellations are aligned and the sky portal is open."
      : "Your move budget is exhausted before the required constellations were completed. Restart the level to try again.";
    resultOverlay.hidden = false;
    restartButton.focus();
  }

  function findSporeNode(x, y) {
    const hitRadius = Math.max(24, Math.min(state.width, state.height) * 0.045);
    return activeLevelData.nodes.findIndex((node) => {
      const dx = x - node.x * state.width;
      const dy = y - node.y * state.height;
      return dx * dx + dy * dy <= hitRadius * hitRadius;
    });
  }

  function findDormantSpore(x, y) {
    return state.dormantSpores.findIndex((spore) => {
      const dx = x - spore.x * state.width;
      const dy = y - spore.y * state.height;
      const radius = spore.interactionRadius * Math.min(state.width, state.height);
      return dx * dx + dy * dy <= radius * radius;
    });
  }

  function isRouteBlocked(routeIndex) {
    return state.dormantSpores.some((spore) => spore.routeIndex === routeIndex && spore.active);
  }

  function resetDormantSpores() {
    state.dormantSpores.forEach((spore) => {
      spore.phase = spore.phaseOffset;
      spore.active = spore.phase >= spore.cycleDuration - spore.activeDuration;
    });
  }

  function updateDormantSpores(dt) {
    state.dormantSpores.forEach((spore) => {
      spore.phase = (spore.phase + dt) % spore.cycleDuration;
      spore.active = spore.phase >= spore.cycleDuration - spore.activeDuration;
    });
  }

  function updateSpinDirection() {
    let direction = 0;
    pressedSpinKeys.forEach((key) => {
      direction += spinKeyDirections[key];
    });
    direction += state.mouseSpinDirection;
    state.spinDirection = Math.max(-1, Math.min(1, direction));
  }

  function bindSpinButton(button, direction) {
    button.addEventListener("pointerdown", (event) => {
      if (state.mode !== "playing" || event.button !== 0) return;
      event.preventDefault();
      if (!useMove()) return;
      button.setPointerCapture?.(event.pointerId);
      pressedMouseSpinButtons.set(event.pointerId, direction);
      state.mouseSpinDirection = Math.max(-1, Math.min(1,
        state.mouseSpinDirection + direction
      ));
      updateSpinDirection();
    });

    const stopMouseSpin = (event) => {
      if (!pressedMouseSpinButtons.delete(event.pointerId)) return;
      const remainingDirections = [...pressedMouseSpinButtons.values()];
      state.mouseSpinDirection = remainingDirections.reduce(
        (sum, heldDirection) => sum + heldDirection,
        0
      );
      state.mouseSpinDirection = Math.max(-1, Math.min(1, state.mouseSpinDirection));
      updateSpinDirection();
    };

    button.addEventListener("pointerup", stopMouseSpin);
    button.addEventListener("pointercancel", stopMouseSpin);
    button.addEventListener("lostpointercapture", stopMouseSpin);
    button.addEventListener("click", (event) => {
      if (event.detail === 0) spinStarWheel(direction);
    });
  }

  function cancelSelections() {
    state.selectedNode = -1;
    state.selectedTargetName = "";
    interactionStatus.textContent =
      "Selection cancelled. Choose a spore or constellation target.";
  }

  function updateMoveBudgetDisplay() {
    const { remainingMoves, totalMoves } = state;
    moveBudgetStatus.textContent = `${remainingMoves} / ${totalMoves} moves`;
    moveBudgetStatus.setAttribute(
      "aria-label",
      `${remainingMoves} of ${totalMoves} moves remaining`
    );
    moveBudgetStatus.dataset.state = remainingMoves === 0 ? "empty" : "available";
    spinButtons.forEach((button) => {
      button.disabled = remainingMoves === 0;
    });
  }

  function getTutorialStep() {
    if (state.currentLevel !== 1 || state.completedConstellations.has("The Arc")) {
      return -1;
    }
    if (!state.tutorialHasRotated) return 0;
    return state.connectedRoutes.has(0) ? 2 : 1;
  }

  function updateTutorialGuide() {
    const step = getTutorialStep();
    const steps = [
      {
        title: "Step 1 of 3 · Turn the star-wheel",
        instruction: "Use the arrow buttons or A/D keys to rotate. Each turn costs one move.",
      },
      {
        title: "Step 2 of 3 · Grow a hyphae path",
        instruction: "Connect spores 1 and 2 along the glowing route. Click them, or press 1, then 2.",
      },
      {
        title: "Step 3 of 3 · Match The Arc",
        instruction: "Rotate until the bright stars meet The Arc's outlines. A match completes the pattern and refunds one move.",
      },
    ];
    const active = step >= 0;

    tutorialGuide.hidden = !active;
    gameScreen.dataset.tutorialActive = String(active);
    spinControls.dataset.tutorialActive = String(step === 0 || step === 2);
    const arcCard = constellationTargetCards.get("The Arc");
    if (arcCard) {
      arcCard.card.dataset.tutorialTarget = String(step === 2);
    }
    if (!active) return;

    if (tutorialStepLabel.textContent !== steps[step].title) {
      tutorialStepLabel.textContent = steps[step].title;
    }
    if (tutorialInstruction.textContent !== steps[step].instruction) {
      tutorialInstruction.textContent = steps[step].instruction;
    }
  }

  function ensureMovesAvailable() {
    if (state.mode !== "playing") return false;
    if (state.levelComplete) {
      interactionStatus.textContent =
        "Level complete. Return to level select to begin another journey.";
      return false;
    }
    if (state.remainingMoves === 0) {
      interactionStatus.textContent =
        "No moves remaining. Return to level select to try again.";
      return false;
    }
    return true;
  }

  function useMove() {
    if (!ensureMovesAvailable()) return false;
    state.remainingMoves--;
    updateMoveBudgetDisplay();
    if (state.currentLevel === 1 && !state.completedConstellations.has("The Arc")) {
      state.tutorialHasRotated = true;
      updateTutorialGuide();
    }
    if (state.remainingMoves === 0) {
      pressedSpinKeys.clear();
      pressedMouseSpinButtons.clear();
      state.spinDirection = 0;
      state.mouseSpinDirection = 0;
    }
    return true;
  }

  function spinStarWheel(direction) {
    if (state.mode !== "playing" || !useMove()) return;
    state.spinVelocity = Math.max(-3.5, Math.min(3.5, state.spinVelocity + direction * 2.2));
  }

  function selectSporeNode(nodeIndex) {
    if (!Number.isInteger(nodeIndex) || nodeIndex < 0 || nodeIndex >= activeLevelData.nodes.length) {
      if (state.mode === "playing") {
        interactionStatus.textContent = "That spore is not part of this level. Choose a valid spore.";
      }
      return;
    }
    if (!ensureMovesAvailable()) return;

    if (state.selectedNode < 0) {
      state.selectedNode = nodeIndex;
      interactionStatus.textContent = `Spore node ${nodeIndex + 1} selected. Choose another node to grow the hyphae.`;
      return;
    }

    if (state.selectedNode === nodeIndex) {
      state.selectedNode = -1;
      interactionStatus.textContent = "Connection cancelled. Select a starting spore.";
      return;
    }

    const startingNode = state.selectedNode;
    const route = findHyphaeRoute(startingNode, nodeIndex);
    if (route === null) {
      const blockedRoute = findHyphaeRoute(startingNode, nodeIndex, true);
      const blockedSpore = blockedRoute
        ? blockedRoute.map((routeIndex) => state.dormantSpores.find((spore) =>
          spore.routeIndex === routeIndex && spore.active
        ))
          .find(Boolean)
        : null;
      interactionStatus.textContent = blockedSpore
        ? `${blockedSpore.name} is active; wait for pathway ${blockedSpore.routeIndex + 1} to open.`
        : "No hyphae route connects those spores.";
      return;
    }

    const newRoutes = route.filter((routeIndex) => !state.connectedRoutes.has(routeIndex));
    route.forEach((routeIndex) => state.connectedRoutes.add(routeIndex));
    state.selectedNode = nodeIndex;
    updateTutorialGuide();
    updateConstellationValidation();

    if (newRoutes.length === 0) {
      interactionStatus.textContent = `Spore nodes ${startingNode + 1} and ${nodeIndex + 1} are already connected.`;
      return;
    }

    if (state.connectedRoutes.size === activeLevelData.routes.length) {
      interactionStatus.textContent =
        `Network complete: all ${activeLevelData.nodes.length} spore nodes are connected.`;
      return;
    }

    interactionStatus.textContent =
      `Connected spore ${startingNode + 1} to ${nodeIndex + 1}. ` +
      `${state.connectedRoutes.size} of ${activeLevelData.routes.length} pathways grown.`;
  }

  function findHyphaeRoute(startNode, targetNode, includeBlockedRoutes = false) {
    const queue = [{ node: startNode, route: [] }];
    const visited = new Set([startNode]);

    while (queue.length > 0) {
      const current = queue.shift();
      for (let routeIndex = 0; routeIndex < activeLevelData.routes.length; routeIndex++) {
        const route = activeLevelData.routes[routeIndex];
        if (!includeBlockedRoutes && isRouteBlocked(routeIndex)) continue;
        const nextNode = route.from === current.node
          ? route.to
          : route.to === current.node
            ? route.from
            : -1;
        if (nextNode < 0 || visited.has(nextNode)) continue;

        const nextRoute = [...current.route, routeIndex];
        if (nextNode === targetNode) return nextRoute;

        visited.add(nextNode);
        queue.push({ node: nextNode, route: nextRoute });
      }
    }

    return null;
  }

  function startLevel(levelNumber) {
    const level = levels[levelNumber];
    if (!level) {
      throw new Error(`Unknown level: ${levelNumber}`);
    }

    state.currentLevel = levelNumber;
    activeLevelData = levelConfigurations[levelNumber];
    state.mode = "playing";
    state.result = null;
    resultOverlay.hidden = true;
    state.totalMoves = activeLevelData.totalMoves;
    state.remainingMoves = state.totalMoves;
    state.tutorialHasRotated = false;
    updateMoveBudgetDisplay();
    state.selectedNode = -1;
    state.selectedTargetName = "";
    state.hoveredNode = -1;
    state.hoveredHazard = -1;
    state.pointer.active = false;
    canvas.style.cursor = "crosshair";
    state.connectedRoutes.clear();
    state.dormantSpores = activeLevelData.sporeDefinitions.map((spore) => ({
      ...spore,
      phase: spore.phaseOffset,
      active: false,
    }));
    resetDormantSpores();
    state.completedConstellations.clear();
    state.completedDualPairs.clear();
    state.levelComplete = false;
    state.portalState = "inactive";
    state.portalActivatedAt = 0;
    portalStatus.dataset.state = state.portalState;
    portalStatus.textContent = "Sky portal dormant";
    levelCompletionStatus.hidden = true;
    levelCompletionStatus.textContent = "";
    dualObjectiveStatus.hidden = state.currentLevel !== 2;
    dualObjectiveStatus.textContent =
      state.currentLevel === 2
        ? "Dual objectives 0/2 · Twin Lanes + Braid Crossing"
        : "";
    pressedSpinKeys.clear();
    pressedMouseSpinButtons.clear();
    state.spinDirection = 0;
    state.mouseSpinDirection = 0;
    state.spinVelocity = 0;
    state.wheelAngle = 0;
    activeLevelData.planisphereComponents.forEach((component, index) => {
      component.rotation = activeLevelData.wheelBaseRotations[index];
    });
    interactionStatus.textContent = levelNumber === 2
      ? "Select numbered spores to grow split-lane paths. Press 1 through 9."
      : "Select one glowing spore, then another to grow a connected route. Press 1 through 4.";
    spinHint.textContent = levelNumber === 2
      ? "Hold A/D, arrows, or spin buttons"
      : "Hold A/D, arrows, or spin buttons";
    levelTitle.textContent = level.title;
    levelDescription.textContent = level.description;
    levelObjective.textContent = level.objective;
    constellationInstructions.textContent = level.patternInstructions;
    titleScreen.hidden = true;
    gameScreen.hidden = false;
    gameScreen.dataset.level = String(levelNumber);
    canvas.setAttribute(
      "aria-label",
      levelNumber === 2
        ? "Level 2 Deep Roots board. Use 1 through 9 to select spores, arrow keys or A/D to rotate, and Escape to cancel."
        : "Level 1 Forest Floor board. Use 1 through 4 to select spores, arrow keys or A/D to rotate, and Escape to cancel."
    );
    renderConstellationTargets();
    updateConstellationValidation();
    updateTutorialGuide();
    document.getElementById("backToMenuButton").focus();
  }

  function showTitleScreen() {
    state.mode = "title";
    state.result = null;
    resultOverlay.hidden = true;
    pressedSpinKeys.clear();
    pressedMouseSpinButtons.clear();
    state.spinDirection = 0;
    state.mouseSpinDirection = 0;
    state.spinVelocity = 0;
    gameScreen.hidden = true;
    titleScreen.hidden = false;
    document.getElementById("startGameButton").focus();
  }

  /**
   * Update game state for the current frame.
   * @param {number} dt - Delta time in seconds.
   */
  function update(dt) {
    state.elapsedTime += dt;
    if (state.mode === "playing" && !state.result && getTutorialStep() < 0) {
      updateDormantSpores(dt);
    }
    state.spinVelocity += state.spinDirection * 5 * dt;
    state.spinVelocity *= Math.exp(-2.2 * dt);
    state.spinVelocity = Math.max(-3.5, Math.min(3.5, state.spinVelocity));
    const rotationVelocity = state.spinVelocity + (state.mode === "title" ? 0.08 : 0);
    state.wheelAngle = (state.wheelAngle + rotationVelocity * dt) % (Math.PI * 2);
    activeLevelData.planisphereComponents.forEach((component) =>
      component.update(dt, rotationVelocity)
    );
    if (state.mode === "playing") {
      updateConstellationValidation();
      if (
        !state.result &&
        state.remainingMoves === 0 &&
        state.spinDirection === 0 &&
        Math.abs(state.spinVelocity) < 0.025
      ) {
        showResult("loss");
      }
    }
    if (dt > 0) {
      const instantFps = 1 / dt;
      state.fps = state.fps * 0.9 + instantFps * 0.1;
    }
  }

  /**
   * Clear canvas and draw deep atmospheric background.
   */
  function drawBackground() {
    const deepRoots = state.currentLevel === 2;
    const gradient = ctx.createRadialGradient(
      state.centerX,
      state.centerY,
      state.radius * 0.08,
      state.centerX,
      state.centerY,
      Math.max(state.width, state.height) * 0.72
    );
    gradient.addColorStop(0, deepRoots ? "#211d3b" : "#102126");
    gradient.addColorStop(0.55, deepRoots ? "#101528" : "#091117");
    gradient.addColorStop(1, deepRoots ? "#080a14" : "#05080c");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, state.width, state.height);
  }

  function drawGroveBackground() {
    const { width, height } = state;
    const deepRoots = state.currentLevel === 2;
    const ground = ctx.createLinearGradient(0, 0, 0, height);
    ground.addColorStop(0, deepRoots ? "#211a35" : "#15201d");
    ground.addColorStop(0.35, deepRoots ? "#11172a" : "#0a1717");
    ground.addColorStop(1, deepRoots ? "#090d1a" : "#071012");
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, width, height);

    const ambientGlow = ctx.createRadialGradient(
      width * 0.48,
      height * 0.52,
      0,
      width * 0.48,
      height * 0.52,
      Math.max(width, height) * 0.62
    );
    ambientGlow.addColorStop(
      0,
      deepRoots ? "rgba(105, 76, 167, 0.23)" : "rgba(40, 111, 91, 0.18)"
    );
    ambientGlow.addColorStop(1, deepRoots ? "rgba(8, 10, 20, 0)" : "rgba(4, 10, 12, 0)");
    ctx.fillStyle = ambientGlow;
    ctx.fillRect(0, 0, width, height);
  }

  function drawSkyPortal() {
    const activated = state.portalState === "activated";
    const portrait = state.width < 600 && state.height > state.width;
    const centerX = state.centerX;
    const centerY = state.height * (portrait ? 0.45 : 0.28);
    const baseRadius = Math.min(state.width, state.height) * (portrait ? 0.082 : 0.1);
    const age = activated
      ? state.elapsedTime - state.portalActivatedAt
      : state.elapsedTime * 0.3;
    const pulse = activated
      ? 0.94 + Math.sin(age * 2.5) * 0.06
      : 0.98 + Math.sin(age * 1.2) * 0.02;
    const radius = baseRadius * pulse;

    ctx.save();
    const glow = ctx.createRadialGradient(centerX, centerY, radius * 0.12, centerX, centerY, radius * 1.55);
    glow.addColorStop(0, activated ? "rgba(109, 255, 219, 0.42)" : "rgba(89, 207, 179, 0.12)");
    glow.addColorStop(0.55, activated ? "rgba(59, 230, 194, 0.2)" : "rgba(52, 161, 143, 0.05)");
    glow.addColorStop(1, "rgba(21, 108, 105, 0)");
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 1.55, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.translate(centerX, centerY);
    ctx.rotate(age * (activated ? 0.42 : 0.08));
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * 0.68, 0, 0, Math.PI * 2);
    ctx.strokeStyle = activated ? "rgba(148, 255, 221, 0.94)" : "rgba(115, 222, 192, 0.34)";
    ctx.lineWidth = activated ? 2.4 : 1.4;
    ctx.shadowColor = activated ? "#62ffd0" : "#48c9aa";
    ctx.shadowBlur = activated ? 24 : 8;
    ctx.stroke();
    ctx.shadowBlur = 0;

    for (let ring = 0; ring < 3; ring++) {
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        radius * (0.77 - ring * 0.13),
        radius * (0.51 - ring * 0.075),
        ring * 0.58,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = activated
        ? `rgba(130, 255, 225, ${0.72 - ring * 0.16})`
        : `rgba(116, 219, 193, ${0.2 - ring * 0.04})`;
      ctx.lineWidth = activated ? 1.5 : 1;
      ctx.stroke();
    }

    const core = ctx.createRadialGradient(0, 0, radius * 0.06, 0, 0, radius * 0.58);
    core.addColorStop(0, activated ? "rgba(222, 255, 241, 0.95)" : "rgba(103, 210, 183, 0.28)");
    core.addColorStop(0.35, activated ? "rgba(62, 241, 205, 0.72)" : "rgba(49, 151, 135, 0.13)");
    core.addColorStop(1, "rgba(20, 95, 92, 0)");
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.58, radius * 0.39, 0, 0, Math.PI * 2);
    ctx.fillStyle = core;
    ctx.fill();

    for (let arc = 0; arc < 3; arc++) {
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        radius * (0.43 - arc * 0.08),
        radius * (0.18 - arc * 0.025),
        age * (activated ? 0.8 : 0.16) + arc * 1.9,
        0.2,
        Math.PI * 1.65
      );
      ctx.strokeStyle = activated
        ? "rgba(224, 255, 238, 0.72)"
        : "rgba(123, 232, 197, 0.2)";
      ctx.lineWidth = activated ? 1.6 : 1;
      ctx.stroke();
    }

    const particleCount = activated ? 14 : 8;
    for (let index = 0; index < particleCount; index++) {
      const angle = (index / particleCount) * Math.PI * 2 + age * (activated ? 0.8 : 0.18);
      const orbit = radius * (0.78 + 0.22 * Math.sin(age * 1.6 + index));
      const particleX = Math.cos(angle) * orbit;
      const particleY = Math.sin(angle) * orbit * 0.68;
      ctx.beginPath();
      ctx.arc(particleX, particleY, activated ? 2 : 1.2, 0, Math.PI * 2);
      ctx.fillStyle = activated ? "rgba(221, 255, 239, 0.95)" : "rgba(162, 241, 210, 0.48)";
      ctx.shadowColor = activated ? "#7dffd4" : "#62d6b6";
      ctx.shadowBlur = activated ? 12 : 5;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGroveSoilAndRoots() {
    const { width, height } = state;
    const scale = Math.min(width / 1000, height / 650);
    const deepRoots = state.currentLevel === 2;

    ctx.save();
    ctx.fillStyle = deepRoots
      ? "rgba(28, 22, 45, 0.9)"
      : "rgba(34, 39, 29, 0.83)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    if (deepRoots) {
      ctx.lineTo(width, height * 0.26);
      ctx.bezierCurveTo(width * 0.83, height * 0.16, width * 0.73, height * 0.33, width * 0.6, height * 0.25);
      ctx.bezierCurveTo(width * 0.45, height * 0.13, width * 0.34, height * 0.32, width * 0.21, height * 0.24);
      ctx.bezierCurveTo(width * 0.11, height * 0.17, width * 0.08, height * 0.3, 0, height * 0.22);
    } else {
      ctx.lineTo(width, height * 0.1);
      ctx.bezierCurveTo(width * 0.76, height * 0.16, width * 0.35, height * 0.07, 0, height * 0.15);
    }
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    if (deepRoots) {
      ctx.moveTo(0, height * 0.22);
      ctx.bezierCurveTo(width * 0.24, height * 0.31, width * 0.69, height * 0.13, width, height * 0.26);
    } else {
      ctx.moveTo(0, height * 0.1);
      ctx.bezierCurveTo(width * 0.24, height * 0.19, width * 0.62, height * 0.08, width, height * 0.14);
    }
    ctx.strokeStyle = deepRoots
      ? "rgba(164, 133, 212, 0.34)"
      : "rgba(133, 153, 100, 0.22)";
    ctx.lineWidth = Math.max(1, 2 * scale);
    ctx.stroke();

    const roots = deepRoots
      ? [
        [0.05, 0.01, 0.11, 0.16, 0.05, 0.3, 0.18, 0.4],
        [0.21, 0, 0.14, 0.2, 0.32, 0.24, 0.31, 0.45],
        [0.38, 0, 0.42, 0.14, 0.34, 0.25, 0.46, 0.4],
        [0.6, 0, 0.55, 0.19, 0.69, 0.18, 0.66, 0.39],
        [0.8, 0, 0.9, 0.14, 0.74, 0.26, 0.82, 0.45],
        [0.98, 0.02, 0.88, 0.18, 0.96, 0.3, 0.86, 0.42],
        [0.02, 0.83, 0.16, 0.74, 0.2, 0.89, 0.3, 0.99],
        [0.99, 0.74, 0.88, 0.82, 0.92, 0.96, 0.75, 1],
        [0.34, 0.58, 0.38, 0.68, 0.44, 0.73, 0.49, 0.9],
      ]
      : [
        [0.08, 0.08, 0.16, 0.18, 0.1, 0.3, 0.2, 0.38],
        [0.31, 0.08, 0.28, 0.22, 0.38, 0.24, 0.36, 0.34],
        [0.68, 0.08, 0.61, 0.2, 0.75, 0.23, 0.72, 0.35],
        [0.93, 0.09, 0.84, 0.21, 0.9, 0.3, 0.82, 0.37],
        [0.02, 0.84, 0.12, 0.76, 0.16, 0.88, 0.24, 0.96],
        [0.98, 0.78, 0.84, 0.82, 0.9, 0.92, 0.79, 1],
      ];
    roots.forEach(([x1, y1, cx1, cy1, cx2, cy2, x2, y2], index) => {
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.bezierCurveTo(cx1 * width, cy1 * height, cx2 * width, cy2 * height, x2 * width, y2 * height);
      ctx.strokeStyle = deepRoots
        ? index % 2 === 0
          ? "rgba(115, 100, 157, 0.5)"
          : "rgba(93, 111, 164, 0.4)"
        : index % 2 === 0
          ? "rgba(94, 112, 73, 0.42)"
          : "rgba(77, 104, 79, 0.36)";
      ctx.lineWidth = Math.max(2, (index % 3 === 0 ? 8 : 4) * scale);
      ctx.lineCap = "round";
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawHyphaeNetwork() {
    const { width, height } = state;
    const scale = Math.min(width / 1000, height / 650);
    const deepRoots = state.currentLevel === 2;
    const traceCurve = (curve) => {
      const [x1, y1, cx1, cy1, cx2, cy2, x2, y2] = curve;
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.bezierCurveTo(cx1 * width, cy1 * height, cx2 * width, cy2 * height, x2 * width, y2 * height);
    };

    activeLevelData.routes.forEach((route, routeIndex) => {
      const blocked = isRouteBlocked(routeIndex);
      const active = state.connectedRoutes.has(routeIndex) && !blocked;

      traceCurve(route.curve);
      ctx.strokeStyle = "rgba(3, 11, 12, 0.78)";
      ctx.lineWidth = Math.max(13, 27 * scale);
      ctx.lineCap = "round";
      ctx.stroke();

      traceCurve(route.curve);
      ctx.strokeStyle = blocked
        ? "rgba(196, 77, 58, 0.28)"
        : deepRoots
          ? "rgba(75, 93, 148, 0.3)"
          : "rgba(39, 117, 93, 0.28)";
      ctx.lineWidth = Math.max(5, 11 * scale);
      ctx.shadowColor = blocked
        ? "rgba(255, 79, 58, 0.42)"
        : deepRoots
          ? "rgba(116, 150, 255, 0.58)"
          : "rgba(84, 233, 168, 0.58)";
      ctx.shadowBlur = blocked ? 8 * scale : 14 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;

      traceCurve(route.curve);
      ctx.strokeStyle = blocked
        ? "rgba(230, 126, 91, 0.44)"
        : deepRoots
          ? "rgba(151, 183, 255, 0.5)"
          : "rgba(127, 237, 183, 0.42)";
      ctx.lineWidth = Math.max(1.5, 2.4 * scale);
      ctx.stroke();

      if (active) {
        traceCurve(route.curve);
        ctx.strokeStyle = deepRoots
          ? "rgba(90, 206, 242, 0.78)"
          : "rgba(80, 240, 153, 0.72)";
        ctx.lineWidth = Math.max(6, 9 * scale);
        ctx.shadowColor = deepRoots ? "#67d7ff" : "#56f5a1";
        ctx.shadowBlur = 19 * scale;
        ctx.stroke();
        ctx.shadowBlur = 0;

        traceCurve(route.curve);
        ctx.strokeStyle = deepRoots
          ? "rgba(216, 244, 255, 0.94)"
          : "rgba(210, 255, 222, 0.9)";
        ctx.lineWidth = Math.max(1.5, 2.5 * scale);
        ctx.stroke();

        const progress = (state.elapsedTime * 0.18 + routeIndex * 0.31) % 1;
        const inverse = 1 - progress;
        const [x1, y1, cx1, cy1, cx2, cy2, x2, y2] = route.curve;
        const x = (
          inverse ** 3 * x1 +
          3 * inverse ** 2 * progress * cx1 +
          3 * inverse * progress ** 2 * cx2 +
          progress ** 3 * x2
        ) * width;
        const y = (
          inverse ** 3 * y1 +
          3 * inverse ** 2 * progress * cy1 +
          3 * inverse * progress ** 2 * cy2 +
          progress ** 3 * y2
        ) * height;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(2, 3 * scale), 0, Math.PI * 2);
        ctx.fillStyle = deepRoots ? "#e4faff" : "#e5ffeb";
        ctx.shadowColor = deepRoots ? "#66d9ff" : "#69ffa9";
        ctx.shadowBlur = 12 * scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    activeLevelData.decorativeHyphae.forEach((curve) => {
      traceCurve(curve);
      ctx.strokeStyle = "rgba(3, 11, 12, 0.64)";
      ctx.lineWidth = Math.max(7, 14 * scale);
      ctx.lineCap = "round";
      ctx.stroke();

      traceCurve(curve);
      ctx.strokeStyle = deepRoots
        ? "rgba(100, 86, 158, 0.26)"
        : "rgba(39, 117, 93, 0.19)";
      ctx.lineWidth = Math.max(2.5, 5 * scale);
      ctx.stroke();
    });
  }

  function drawDormantSpores() {
    const { width, height, hoveredHazard, elapsedTime } = state;
    const scale = Math.min(width / 1000, height / 650);
    const dimension = Math.min(width, height);

    state.dormantSpores.forEach((spore, index) => {
      const x = spore.x * width;
      const y = spore.y * height;
      const interactionRadius = spore.interactionRadius * dimension;
      const bodyRadius = Math.max(6, 11 * scale);
      const hovered = index === hoveredHazard;
      const pulse = spore.active
        ? 1 + Math.sin(elapsedTime * 7 + index) * 0.12
        : 1 + Math.sin(elapsedTime * 1.2 + index) * 0.035;

      const [x1, y1, cx1, cy1, cx2, cy2, x2, y2] = spore.branch;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.bezierCurveTo(cx1 * width, cy1 * height, cx2 * width, cy2 * height, x2 * width, y2 * height);
      ctx.strokeStyle = "rgba(3, 11, 12, 0.8)";
      ctx.lineWidth = Math.max(8, 15 * scale);
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.bezierCurveTo(cx1 * width, cy1 * height, cx2 * width, cy2 * height, x2 * width, y2 * height);
      ctx.strokeStyle = spore.active
        ? "rgba(213, 87, 61, 0.7)"
        : "rgba(149, 125, 77, 0.48)";
      ctx.lineWidth = Math.max(2, 4 * scale);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, interactionRadius * (spore.active ? pulse : 1), 0, Math.PI * 2);
      ctx.fillStyle = spore.active
        ? "rgba(232, 74, 51, 0.14)"
        : "rgba(170, 139, 76, 0.055)";
      ctx.fill();
      ctx.strokeStyle = spore.active
        ? "rgba(255, 117, 78, 0.94)"
        : hovered
          ? "rgba(229, 194, 123, 0.86)"
          : "rgba(177, 151, 98, 0.52)";
      ctx.lineWidth = spore.active || hovered ? 1.8 : 1.1;
      ctx.setLineDash(spore.active ? [3 * scale, 3 * scale] : [2 * scale, 5 * scale]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (spore.active) {
        for (let ray = 0; ray < 8; ray++) {
          const angle = (ray / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(
            x + Math.cos(angle) * bodyRadius * 1.15,
            y + Math.sin(angle) * bodyRadius * 1.15
          );
          ctx.lineTo(
            x + Math.cos(angle) * bodyRadius * 1.65 * pulse,
            y + Math.sin(angle) * bodyRadius * 1.65 * pulse
          );
          ctx.strokeStyle = "rgba(255, 103, 74, 0.86)";
          ctx.lineWidth = Math.max(1, 1.5 * scale);
          ctx.stroke();
        }
      }

      const sporeGradient = ctx.createRadialGradient(
        x - bodyRadius * 0.28,
        y - bodyRadius * 0.32,
        1,
        x,
        y,
        bodyRadius * 1.25
      );
      sporeGradient.addColorStop(0, spore.active ? "#ffb08a" : "#a8905b");
      sporeGradient.addColorStop(0.42, spore.active ? "#b84738" : "#62553b");
      sporeGradient.addColorStop(1, spore.active ? "#421e24" : "#252c25");
      ctx.beginPath();
      ctx.ellipse(x, y, bodyRadius * 0.74, bodyRadius, -0.24, 0, Math.PI * 2);
      ctx.fillStyle = sporeGradient;
      ctx.shadowColor = spore.active ? "#ff654f" : "#bfa15f";
      ctx.shadowBlur = spore.active ? 18 * scale : hovered ? 10 * scale : 4 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = spore.active
        ? "rgba(255, 185, 145, 0.88)"
        : "rgba(205, 180, 119, 0.6)";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (spore.active) {
        ctx.beginPath();
        ctx.moveTo(x - bodyRadius * 0.28, y - bodyRadius * 0.28);
        ctx.lineTo(x + bodyRadius * 0.28, y + bodyRadius * 0.28);
        ctx.moveTo(x + bodyRadius * 0.28, y - bodyRadius * 0.28);
        ctx.lineTo(x - bodyRadius * 0.28, y + bodyRadius * 0.28);
        ctx.strokeStyle = "rgba(255, 218, 193, 0.92)";
        ctx.lineWidth = Math.max(1, 1.5 * scale);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, bodyRadius * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(224, 206, 156, 0.8)";
        ctx.fill();
      }

      ctx.fillStyle = spore.active ? "#ffb29a" : "#c1b184";
      ctx.font = `600 ${Math.max(8, 9 * scale)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(
        spore.active ? "BLOCKED" : "DORMANT",
        x,
        y - interactionRadius - 5 * scale
      );
      ctx.restore();
    });
  }

  function drawMushroom(x, y, size, hue, phase = 0) {
    const { width, height, elapsedTime } = state;
    const scale = Math.min(width / 1000, height / 650);
    const xPos = x * width;
    const yPos = y * height;
    const stemHeight = size * 1.7 * scale;
    const pulse = 0.92 + Math.sin(elapsedTime * 1.4 + phase) * 0.08;

    ctx.save();
    ctx.strokeStyle = "rgba(165, 211, 172, 0.5)";
    ctx.lineWidth = Math.max(2, size * 0.18 * scale);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(xPos, yPos);
    ctx.quadraticCurveTo(xPos - size * 0.15 * scale, yPos - stemHeight * 0.55, xPos, yPos - stemHeight);
    ctx.stroke();

    ctx.shadowColor = hue;
    ctx.shadowBlur = size * 1.4 * scale * pulse;
    ctx.fillStyle = hue;
    ctx.beginPath();
    ctx.ellipse(xPos, yPos - stemHeight, size * scale * pulse, size * 0.48 * scale * pulse, 0, Math.PI, 0);
    ctx.lineTo(xPos + size * scale * pulse, yPos - stemHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGroveDecorations() {
    const { width, height } = state;
    const scale = Math.min(width / 1000, height / 650);
    const deepRoots = state.currentLevel === 2;

    const mushrooms = deepRoots
      ? [
        [0.07, 0.52, 19, "#aa91ff", 0.2],
        [0.94, 0.47, 22, "#8caeff", 1.3],
        [0.16, 0.82, 14, "#75d5ed", 2.1],
        [0.93, 0.92, 18, "#c89cff", 0.8],
        [0.38, 0.12, 12, "#8fb6ff", 1.7],
        [0.72, 0.3, 15, "#a8a1ff", 2.8],
        [0.53, 0.94, 11, "#78e1dc", 0.6],
      ]
      : [
        [0.08, 0.47, 16, "#73d6a0", 0.2],
        [0.92, 0.41, 21, "#8de7bd", 1.3],
        [0.12, 0.76, 12, "#66c9aa", 2.1],
        [0.93, 0.94, 17, "#8ecb91", 0.8],
        [0.31, 0.19, 9, "#6dc8a5", 1.7],
        [0.7, 0.24, 11, "#89d9ad", 2.8],
      ];
    mushrooms.forEach(([x, y, size, hue, phase]) => drawMushroom(x, y, size, hue, phase));

    const motes = deepRoots
      ? [
        [0.1, 0.26], [0.25, 0.48], [0.36, 0.57], [0.49, 0.12],
        [0.64, 0.83], [0.77, 0.46], [0.9, 0.61], [0.16, 0.9],
        [0.62, 0.28], [0.84, 0.17], [0.46, 0.93], [0.08, 0.68],
        [0.53, 0.49], [0.73, 0.75], [0.33, 0.83], [0.91, 0.23],
      ]
      : [
        [0.12, 0.31], [0.29, 0.7], [0.34, 0.56], [0.49, 0.2],
        [0.68, 0.83], [0.73, 0.33], [0.9, 0.62], [0.16, 0.9],
        [0.62, 0.22], [0.84, 0.18], [0.46, 0.9], [0.08, 0.63],
      ];
    ctx.save();
    motes.forEach(([x, y], index) => {
      const shimmer = 0.45 + 0.35 * Math.sin(state.elapsedTime * 1.8 + index);
      ctx.beginPath();
      ctx.arc(x * width, y * height, Math.max(1, 1.7 * scale), 0, Math.PI * 2);
      ctx.fillStyle = deepRoots
        ? `rgba(188, 180, 255, ${shimmer})`
        : `rgba(173, 243, 186, ${shimmer})`;
      ctx.fill();
    });

    const crystalSize = Math.max(5, 11 * scale);
    const crystals = deepRoots
      ? [
        [0.04, 0.57, "#8c83df"],
        [0.96, 0.68, "#94a8ff"],
        [0.25, 0.9, "#a98af0"],
        [0.73, 0.94, "#6fcde0"],
        [0.58, 0.08, "#ae9bff"],
      ]
      : [
        [0.04, 0.61, "rgba(94, 169, 149, 0.58)"],
        [0.96, 0.68, "rgba(119, 158, 120, 0.5)"],
        [0.27, 0.88, "rgba(94, 169, 149, 0.58)"],
        [0.73, 0.91, "rgba(119, 158, 120, 0.5)"],
      ];
    crystals.forEach(([x, y, color]) => {
      const xPos = x * width;
      const yPos = y * height;
      ctx.beginPath();
      ctx.moveTo(xPos, yPos - crystalSize);
      ctx.lineTo(xPos + crystalSize * 0.48, yPos);
      ctx.lineTo(xPos, yPos + crystalSize * 0.8);
      ctx.lineTo(xPos - crystalSize * 0.48, yPos);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    });
    ctx.restore();
  }

  function drawSporeNodes() {
    const { width, height, hoveredNode, selectedNode, elapsedTime } = state;
    const scale = Math.min(width / 1000, height / 650);
    const nodeRadius = Math.max(8, 10 * scale);
    const deepRoots = state.currentLevel === 2;
    const nodeGlow = deepRoots ? "#91caff" : "#80f4b6";

    activeLevelData.nodes.forEach((node, index) => {
      const x = node.x * width;
      const y = node.y * height;
      const isFocused = index === hoveredNode || index === selectedNode;
      const isConnected = activeLevelData.routes.some((route, routeIndex) =>
        state.connectedRoutes.has(routeIndex) &&
        !isRouteBlocked(routeIndex) &&
        (route.from === index || route.to === index)
      );
      const pulse = 1 + Math.sin(elapsedTime * 2 + index) * 0.08;
      const outerRadius = (isFocused ? 31 : 25) * scale * pulse;

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, outerRadius, 0, Math.PI * 2);
      ctx.fillStyle = isFocused ? "rgba(130, 246, 185, 0.1)" : "rgba(92, 223, 159, 0.045)";
      ctx.fill();
      ctx.strokeStyle = isFocused || isConnected
        ? deepRoots
          ? "rgba(197, 226, 255, 0.98)"
          : "rgba(171, 255, 204, 0.95)"
        : deepRoots
          ? "rgba(148, 198, 255, 0.78)"
          : "rgba(132, 240, 184, 0.72)";
      ctx.lineWidth = isFocused ? 2 : 1.5;
      ctx.setLineDash(isFocused ? [] : [3 * scale, 4 * scale]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.shadowColor = nodeGlow;
      ctx.shadowBlur = (isFocused ? 22 : 14) * scale;
      ctx.beginPath();
      ctx.arc(x, y, nodeRadius * pulse, 0, Math.PI * 2);
      ctx.fillStyle = isFocused || isConnected
        ? deepRoots ? "#e4f3ff" : "#e1ffe9"
        : deepRoots ? "#9bcaff" : "#a6f4c5";
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = isFocused
        ? deepRoots ? "#e3f1ff" : "#d4ffe3"
        : deepRoots ? "rgba(197, 219, 255, 0.82)" : "rgba(201, 241, 215, 0.78)";
      ctx.font = `600 ${Math.max(10, 11 * scale)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(index + 1).padStart(2, "0"), x, y + outerRadius + 13 * scale);
      ctx.restore();
    });
  }

  function drawConstellationAlignment() {
    const target = getActiveConstellationTarget();
    if (!target) return;

    const expectedPoints = target.stars.map((star) =>
      getRotatedTargetStar(star, target.rotation)
    );
    const currentPoints = target.stars.map((star) =>
      getRotatedTargetStar(star, state.wheelAngle)
    );
    const scale = Math.min(state.width / 1000, state.height / 650);

    ctx.save();
    ctx.lineWidth = Math.max(1, 1.5 * scale);
    ctx.setLineDash([3 * scale, 4 * scale]);
    target.connections.forEach(([fromIndex, toIndex]) => {
      ctx.beginPath();
      ctx.moveTo(expectedPoints[fromIndex].x, expectedPoints[fromIndex].y);
      ctx.lineTo(expectedPoints[toIndex].x, expectedPoints[toIndex].y);
      ctx.strokeStyle = `${target.color}55`;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    target.connections.forEach(([fromIndex, toIndex]) => {
      ctx.beginPath();
      ctx.moveTo(currentPoints[fromIndex].x, currentPoints[fromIndex].y);
      ctx.lineTo(currentPoints[toIndex].x, currentPoints[toIndex].y);
      ctx.strokeStyle = "rgba(191, 255, 218, 0.52)";
      ctx.lineWidth = Math.max(1, 1.8 * scale);
      ctx.stroke();
    });

    expectedPoints.forEach((point) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(3, 4 * scale), 0, Math.PI * 2);
      ctx.strokeStyle = target.color;
      ctx.lineWidth = Math.max(1, 1.4 * scale);
      ctx.stroke();
    });

    currentPoints.forEach((point) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(2, 2.5 * scale), 0, Math.PI * 2);
      ctx.fillStyle = "#ecfff2";
      ctx.shadowColor = target.color;
      ctx.shadowBlur = 8 * scale;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    ctx.restore();
  }

  function drawFungalGrove() {
    drawGroveBackground();
    drawSkyPortal();
    drawPlanisphereComponents();
    drawGroveSoilAndRoots();
    drawConstellationAlignment();
    drawHyphaeNetwork();
    drawDormantSpores();
    drawGroveDecorations();
    drawSporeNodes();
    drawTutorialGuidance();
  }

  function drawTutorialGuidance() {
    const step = getTutorialStep();
    if (step < 0) return;

    const { width, height, elapsedTime } = state;
    const scale = Math.min(width / 1000, height / 650);
    const pulse = 1 + Math.sin(elapsedTime * 4) * 0.08;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 226, 145, 0.88)";
    ctx.lineWidth = Math.max(2, 3 * scale);
    ctx.shadowColor = "#ffe39d";
    ctx.shadowBlur = 14 * scale;

    if (step === 0) {
      ctx.beginPath();
      ctx.arc(state.centerX, state.centerY, state.radius + 9 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    } else if (step === 1) {
      const [x1, y1, cx1, cy1, cx2, cy2, x2, y2] = activeLevelData.routes[0].curve;
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.bezierCurveTo(cx1 * width, cy1 * height, cx2 * width, cy2 * height, x2 * width, y2 * height);
      ctx.setLineDash([8 * scale, 6 * scale]);
      ctx.lineWidth = Math.max(6, 10 * scale);
      ctx.stroke();
      ctx.setLineDash([]);
      [0, 1].forEach((nodeIndex) => {
        const node = activeLevelData.nodes[nodeIndex];
        ctx.beginPath();
        ctx.arc(node.x * width, node.y * height, Math.max(24, 30 * scale) * pulse, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(2, 3 * scale);
        ctx.stroke();
      });
    } else {
      const target = activeLevelData.targets[0];
      target.stars.forEach((star) => {
        const point = getRotatedTargetStar(star, target.rotation);
        ctx.beginPath();
        ctx.arc(point.x, point.y, Math.max(7, 10 * scale) * pulse, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    ctx.restore();
  }

  /**
   * Draw the circular planisphere frame and faint degree ticks.
   */
  function drawPlanisphereComponents() {
    activeLevelData.planisphereComponents.forEach((component) => {
      component.draw(ctx, state.width, state.height);
    });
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
    if (state.mode !== "playing") return;

    ctx.save();
    ctx.fillStyle = "rgba(216, 243, 220, 0.85)";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(levels[state.currentLevel].title, 20, 18);

    ctx.fillStyle = "rgba(166, 244, 212, 0.45)";
    ctx.font = "400 12px system-ui, -apple-system, sans-serif";
    ctx.fillText(`FPS: ${Math.round(state.fps)}`, 20, 42);
    ctx.restore();
  }

  /**
   * Main render pipeline.
   */
  function render() {
    if (state.mode === "playing") {
      drawFungalGrove();
    } else {
      drawBackground();
      drawPlanisphereComponents();
      drawCenterCore();
    }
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
    renderConstellationTargets();
    updateMoveBudgetDisplay();
    resizeCanvas();
    bindEvents();
    requestAnimationFrame(gameLoop);
  }

  init();
})();
