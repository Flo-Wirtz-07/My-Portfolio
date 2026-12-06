
/* ========================================
   BR.10 — ASCII SHIFT Engine

   Converts environment images into ASCII
   particles and reconstructs them in a
   horizontally mirrored position.
======================================== */

import {
  useEffect,
  useRef,
} from "react";

import {
  useMotionValueEvent,
} from "motion/react";


/* ========================================
   Engine Configuration
======================================== */

const ASCII_CHARACTERS = "01:+.";

const CONFIG = {

  desktopSpacing: 8,

  mobileSpacing: 7,

  /* Persistent background particle intensity. */

  grainOpacity: 0.2,


  /* ==========================================================
     ASCII FUSION CONFIGURATION

     These values control the shared particle field
     used between two grain-based cinematic scenes.
     ========================================================== */

  // Maximum background intensity during fusion.
  fusionOpacity: 0.65,

  // Shared character size during the transition.
  fusionFontSize: 8,


  brightnessThreshold: 0.035,

  dissolveDuration: 0.23,

  travelStart: 0.12,

  travelEnd: 0.72,

  horizontalScatter: 90,

  verticalScatter: 65,

  arcStrength: 0.12,

  maxPixelRatio: 1.5,

  maxParticles: 24000,

};


/* ========================================
   Mathematical Utilities
======================================== */

/* Restrict a value to the range 0–1. */

function clamp(value) {

  return Math.max(
    0,
    Math.min(1, value)
  );

}


/* Smooth acceleration and deceleration.

   Unlike linear interpolation, smoothstep
   gradually starts and stops movement. */

function smoothstep(value) {

  const t = clamp(value);

  return t * t * (3 - 2 * t);

}


/* Interpolate between two positions. */

function lerp(start, end, progress) {

  return start + (end - start) * progress;

}


/* Assembly has its own three-stage path: snap to tiles, transfer
   the tiles horizontally, then unpack into the destination artwork.
   No mirror arc or environment scatter is applied to this strategy. */
function getAssemblyPosition(particle, startX, endX, width, height, progress) {
  const t = smoothstep((progress - CONFIG.travelStart) /
    (CONFIG.travelEnd - CONFIG.travelStart));
  const size = 64;
  const sourceTile = Math.round(startX / size) * size;
  const targetTile = Math.round(endX / size) * size;
  const tileY = Math.round(particle.y / size) * size;
  const localX = particle.seedX * 18;
  const localY = particle.seedY * 18;
  const packedX = sourceTile + localX;
  const unpackX = targetTile + localX;
  const packedY = tileY + localY;

  if (t < 0.3) {
    const p = smoothstep(t / 0.3);
    return { x: lerp(startX, packedX, p), y: lerp(particle.y, packedY, p) };
  }
  if (t < 0.7) {
    const p = smoothstep((t - 0.3) / 0.4);
    return { x: lerp(packedX, unpackX, p), y: packedY };
  }
  const p = smoothstep((t - 0.7) / 0.3);
  return { x: lerp(unpackX, endX, p), y: lerp(packedY, particle.y, p) };
}

/* Shared chapter movement: mirror or assembly, with the original
   environment-specific scatter. Fusion changes appearance, not strategy. */
function getFusionPosition(particle, startX, endX, width, height, progress, strategy, environment) {
  if (strategy === "assembly") {
    return getAssemblyPosition(particle, startX, endX, width, height, progress);
  }
  const travel = smoothstep((progress - CONFIG.travelStart) / (CONFIG.travelEnd - CONFIG.travelStart));
  const x = lerp(startX, endX, travel);
  const envelope = Math.sin(Math.PI * travel);
  const strength = envelope * (0.4 + particle.brightness);
  let scatterX = particle.seedX * CONFIG.horizontalScatter * strength;
  let scatterY = particle.seedY * CONFIG.verticalScatter * strength;
  if (environment.id === "genesis") scatterY -= 120 * strength;
  if (environment.id === "aeternum") scatterX += Math.sin(particle.y * 0.045) * 65 * strength;
  const arc = envelope * Math.sin(particle.y * 0.018 + particle.x * 0.007) * height * CONFIG.arcStrength;
  const offset = strategyOffset(strategy, { ...particle, x }, width, height, travel);
  return { x: x + scatterX + offset.x, y: particle.y + scatterY + arc + offset.y };
}

/* ============================================================
   ASCII FUSION — PARTICLE COLOUR

   During fusion, both particle groups temporarily
   adopt the same environment accent colour.
   ============================================================ */

function getFusionColor(environment) {
  return environment.accent || "#c4a7e7";
}

/* ========================================
   Image Sampling

   Reproduce CSS background-size: cover
   and background-position accurately.
======================================== */

function sampleImage(
  image,
  width,
  height,
  position
) {

  const sampleCanvas =
    document.createElement("canvas");

  sampleCanvas.width = width;

  sampleCanvas.height = height;

  const context = sampleCanvas.getContext(
    "2d",
    {
      willReadFrequently: true,
    }
  );

  if (!context) return [];


  /* Match the Hero's background crop. */

  const scale = Math.max(

    width / image.naturalWidth,

    height / image.naturalHeight

  );

  const imageWidth =
    image.naturalWidth * scale;

  const imageHeight =
    image.naturalHeight * scale;


  /* Current environments use 65% center.

     Read the horizontal percentage so
     future environments remain compatible. */

  const horizontalPosition =
    Number.parseFloat(position);

  const positionX =
    Number.isFinite(horizontalPosition)
      ? horizontalPosition / 100
      : 0.5;

  const offsetX =
    (width - imageWidth) * positionX;

  const offsetY =
    (height - imageHeight) * 0.5;


  context.drawImage(

    image,

    offsetX,

    offsetY,

    imageWidth,

    imageHeight

  );


  /* Read the original image's RGBA data. */

  const pixels = context.getImageData(

    0,

    0,

    width,

    height

  ).data;


  /* Adapt particle density to screen size. */

  const baseSpacing =
    width < 650
      ? CONFIG.mobileSpacing
      : CONFIG.desktopSpacing;

  const adaptiveSpacing = Math.ceil(

    Math.sqrt(
      (width * height) /
      CONFIG.maxParticles
    )

  );

  const spacing = Math.max(

    baseSpacing,

    adaptiveSpacing

  );

  const particles = [];


  /* ========================================
     Generate Deterministic Particles

     Every particle stores its original
     position, colour and movement seed.
  ======================================== */

  for (
    let y = spacing;
    y < height;
    y += spacing
  ) {

    for (
      let x = spacing;
      x < width;
      x += spacing
    ) {

      const pixelIndex =
        (y * width + x) * 4;

      const red = pixels[pixelIndex];

      const green = pixels[pixelIndex + 1];

      const blue = pixels[pixelIndex + 2];

      const alpha = pixels[pixelIndex + 3];


      /* Normalised brightness. */

      const brightness =
        (red + green + blue) / 765;


      /* Skip nearly black pixels.

         This reduces unnecessary drawing
         and preserves dark negative space. */

      if (
        brightness <
          CONFIG.brightnessThreshold ||
        alpha === 0
      ) {

        continue;

      }


      /* Deterministic movement seeds.

         Avoid Math.random() so reverse
         scrolling reproduces the same path. */

      const seedX = Math.sin(

        x * 12.9898 +
        y * 78.233

      );

      const seedY = Math.cos(

        x * 0.17 +
        y * 0.13

      );


      /* Enhance visibility while retaining
         the environment's original colours. */

      const color = `rgb(${
        Math.min(255, red * 1.6 + 25)
      }, ${
        Math.min(255, green * 1.6 + 25)
      }, ${
        Math.min(255, blue * 1.6 + 25)
      })`;


      particles.push({

        x,

        y,

        brightness,

        seedX,

        seedY,

        color,

        character:
          ASCII_CHARACTERS[
            (x + y) %
            ASCII_CHARACTERS.length
          ],

      });

    }

  }

  return particles;

}


/* ========================================
   Destination Strategies

   All offsets vanish at both endpoints.
   The default mirror retains the original path.
======================================== */

function strategyOffset(strategy, particle, width, height, travel) {
  const envelope = Math.sin(Math.PI * travel);
  const { x, y, seedX, seedY } = particle;
  const dx = x - width / 2;
  const dy = y - height / 2;

  switch (strategy) {
    case "collapse": {
      const angle = travel * Math.PI * 2 * envelope;
      const radius = 1 - envelope * 0.94;
      return {
        x: (dx * Math.cos(angle) - dy * Math.sin(angle)) * radius - dx,
        y: (dx * Math.sin(angle) + dy * Math.cos(angle)) * radius - dy,
      };
    }
    case "assembly": {
      const size = 64;
      return {
        x: (Math.round(x / size) * size - x + seedX * 45) * envelope,
        y: (Math.round(y / size) * size - y + seedY * 45) * envelope,
      };
    }
    case "glitch": {
      const band = Math.floor(y / 22);
      return {
        x: Math.sin(band * 19.7 + Math.floor(travel * 18)) * width * 0.32 * envelope,
        y: 0,
      };
    }
    case "signal":
      return {
        x: 0,
        y: (-dy + Math.sin(x * 0.025 + travel * 8) * height * 0.07) * envelope,
      };
    default:
      return { x: 0, y: 0 };
  }
}

/* Capture visible typography in scene-local coordinates.
   The navigation controller will capture outgoing and incoming
   pages separately, before hiding their foregrounds. */
export function captureTextParticles(scene, selectors) {
  if (!scene) return [];
  const bounds = scene.getBoundingClientRect();
  const width = Math.round(bounds.width);
  const height = Math.round(bounds.height);
  if (!width || !height) return [];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.fillStyle = "white";
  ctx.textBaseline = "alphabetic";
  const visited = new Set();
  for (const root of scene.querySelectorAll(selectors)) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (visited.has(node)) continue;
      visited.add(node);
      const element = node.parentElement;
      const style = getComputedStyle(element);
      if (style.visibility !== "visible" || style.display === "none" ||
          element.closest(".hero-resume-sizer, .hero-resume-announcement")) continue;
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const range = document.createRange();
      for (let i = 0; i < node.length;) {
        const char = String.fromCodePoint(node.textContent.codePointAt(i));
        range.setStart(node, i);
        i += char.length;
        range.setEnd(node, i);
        if (!char.trim()) continue;
        const rect = range.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        const metrics = ctx.measureText(char);
        const ascent = metrics.fontBoundingBoxAscent ?? parseFloat(style.fontSize) * 0.8;
        const descent = metrics.fontBoundingBoxDescent ?? parseFloat(style.fontSize) * 0.2;
        ctx.fillText(char, rect.left - bounds.left,
          rect.top - bounds.top + (rect.height - ascent - descent) / 2 + ascent);
      }
    }
  }
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const particles = [];
  const spacing = Math.max(4, Math.ceil(Math.sqrt(width * height / 12000)));
  for (let y = 0; y < height; y += spacing) {
    for (let x = 0; x < width; x += spacing) {
      const brightness = pixels[(y * width + x) * 4 + 3] / 255;
      if (brightness < 0.12) continue;
      particles.push({ x, y, brightness, color: "#f5f2fa",
        seedX: Math.sin(x * 12.9898 + y * 78.233),
        seedY: Math.cos(x * 0.17 + y * 0.13),
        character: ASCII_CHARACTERS[(x + y) % ASCII_CHARACTERS.length] });
    }
  }
  return particles;
}

/* ========================================
   ASCII Mirror Component
======================================== */

function AsciiMirror({
  environment,
  scrollProgress,
  onReady,
  strategy = "mirror",
  fromMirrored = false,
  toMirrored = true,
  fromBackground = "cinematic",
  toBackground = "cinematic",
  isTransitioning = false,
  textParticlesRef,
}) {

  const canvasRef = useRef(null);

  const contextRef = useRef(null);

  const particlesRef = useRef([]);

  const frameRef = useRef(null);

  const readyRef = useRef(false);


  /* Store dimensions separately from
     the physical Canvas pixel resolution. */

  const dimensionsRef = useRef({

    width: 0,

    height: 0,

  });


  /* ========================================
     Particle Rendering
  ======================================== */

  function renderParticles() {

    const context = contextRef.current;

    if (!context) return;

    const { width, height } =
      dimensionsRef.current;


    /* Always clear the previous frame. */

    context.clearRect(
      0,
      0,
      width,
      height
    );

    if (!readyRef.current) return;


    const progress = clamp(
      scrollProgress.get()
    );


    /* ========================================
       Image Deconstruction Envelope

       0 at the beginning
       1 during particle migration
       0 at the end
    ======================================== */

    /* ========================================================
       BACKGROUND TRANSITION MODES
       ======================================================== */

    const fromGrain = fromBackground === "grain";

    const toGrain = toBackground === "grain";

    const grainToGrain = fromGrain && toGrain;

        /*
     * Fusion activates only between grain scenes
     * with different horizontal orientations.
     *
     * This works in both navigation directions
     * without changing existing cinematic transitions.
     */

    const isFusion =
      isTransitioning &&
      grainToGrain &&
      (fromMirrored !== toMirrored || strategy === "assembly");

    /*
     * Fusion strength starts at zero, reaches
     * its maximum at the midpoint and returns
     * to zero at the destination.
     */

    const fusionStrength = isFusion
      ? smoothstep(
          Math.sin(Math.PI * progress)
        )
      : 0;

    const fusionColor = getFusionColor(
      environment
    );

    const grainOpacity = CONFIG.grainOpacity;

    /* ========================================================
       PARTICLE VISIBILITY ENVELOPE
       ======================================================== */

    /*
     * Cinematic scenes begin and end with zero
     * persistent particle visibility.
     *
     * Grain scenes begin and end with the configured
     * persistent grain intensity.
     */

    const startEnvelope = smoothstep(
      progress / CONFIG.dissolveDuration
    );

    const endEnvelope = smoothstep(
      (1 - progress) / CONFIG.dissolveDuration
    );

    const sourceOpacity = fromGrain
      ? grainOpacity +
        (1 - grainOpacity) * startEnvelope
      : startEnvelope;

    const destinationOpacity = toGrain
      ? grainOpacity +
        (1 - grainOpacity) * endEnvelope
      : endEnvelope;

    /*
     * Grain-to-grain transitions preserve the
     * background intensity.
     *
     * Only foreground text needs reconstruction.
     */

    /* ========================================================
       RESOLVE PARTICLE VISIBILITY

       Idle grain retains its original subtle intensity.

       During fusion, the background becomes brighter
       so it can visually merge with foreground particles.

       Existing cinematic transitions remain unchanged.
       ======================================================== */

    const dissolve = !isTransitioning
      ? toGrain
        ? grainOpacity
        : 0
      : isFusion
        ? lerp(
            grainOpacity,
            CONFIG.fusionOpacity,
            fusionStrength
          )
        : grainToGrain
          ? grainOpacity
          : sourceOpacity * destinationOpacity;

    /* ========================================================
       PARTICLE TRAVEL
       ======================================================== */

    /*
     * Preserve stationary particles when navigating
     * between grain scenes with matching orientations.
     */

    const stationaryBackground =
      grainToGrain &&
      fromMirrored === toMirrored;

    const travel =
      !isTransitioning || stationaryBackground
        ? 0
        : smoothstep(
            (progress - CONFIG.travelStart) /
            (
              CONFIG.travelEnd -
              CONFIG.travelStart
            )
          );

    /*
     * Avoid unnecessary rendering when neither
     * background nor foreground particles are visible.
     */

    if (
      dissolve < 0.001 &&
      !textParticlesRef?.current
    ) {
      return;
    }


    /*
     * Background particles retain their original
     * character size outside fusion.
     *
     * During fusion, both particle groups gradually
     * adopt the same character size.
     */

    const backgroundFontSize = isFusion
      ? lerp(
          9,
          CONFIG.fusionFontSize,
          fusionStrength
        )
      : 9;

    context.font =
      `${backgroundFontSize}px monospace`;

    context.textAlign = "center";

    context.textBaseline = "middle";


    /* ========================================
       Render Every Particle
    ======================================== */

    for (const particle of particlesRef.current) {

      // Spatial dispersion must end BEFORE the artwork crossfade begins.
      const strength =

        Math.sin(Math.PI * travel) *

        (0.4 + particle.brightness);


      /* Horizontal and vertical dispersion. */

      let scatterX =

        particle.seedX *

        CONFIG.horizontalScatter *

        strength;

      let scatterY =

        particle.seedY *

        CONFIG.verticalScatter *

        strength;


      /* ========================================
         Environment-Specific Movement
      ======================================== */

      if (environment.id === "genesis") {

        /* Rising particles inspired by
           the hand reaching towards light. */

        scatterY -= 120 * strength;

      }

      if (environment.id === "aeternum") {

        /* Horizontal wave inspired by
           the architectural environment. */

        scatterX +=

          Math.sin(particle.y * 0.045) *

          65 *

          strength;

      }


      /* ========================================
         Mirrored Destination

         A particle at x = 100 on a
         1000px viewport ends at x = 900.
      ======================================== */

      const sourceX = fromMirrored ? width - particle.x : particle.x;
      const destinationX = toMirrored ? width - particle.x : particle.x;

      const mirroredX = lerp(

        sourceX,

        destinationX,

        travel

      );


      /* Curved travel rather than a
         conventional straight-line flip. */

      const arc =

        Math.sin(Math.PI * travel) *

        Math.sin(

          particle.y * 0.018 +

          particle.x * 0.007

        ) *

        height *

        CONFIG.arcStrength;


      /* ========================================
         Final Particle Coordinates
      ======================================== */

      /* ======================================================
         FINAL PARTICLE COORDINATES
         ====================================================== */

      let x, y;

      /* ------------------------------------------------------
         A. SHARED ASCII FUSION

         Move background particles into the same
         spatial field used by foreground text.
         ------------------------------------------------------ */

      if (isTransitioning && (isFusion || strategy === "assembly")) {
        const position = getFusionPosition(
          particle,
          sourceX,
          destinationX,
          width,
          height,
          progress,
          strategy,
          environment
        );

        x = position.x;
        y = position.y;

      /* ------------------------------------------------------
         B. STATIONARY BACKGROUND

         Preserve persistent grain when the scene
         is idle or its orientation remains unchanged.
         ------------------------------------------------------ */

      } else if (
        !isTransitioning ||
        stationaryBackground
      ) {
        x = fromMirrored
          ? width - particle.x
          : particle.x;

        y = particle.y;

      /* ------------------------------------------------------
         C. STANDARD GRAIN TRANSITION
         ------------------------------------------------------ */

      } else if (grainToGrain) {
        x = mirroredX;
        y = particle.y;

      /* ------------------------------------------------------
         D. EXISTING COLLAPSE TRANSITION

         Preserve the original Home reconstruction.
         ------------------------------------------------------ */

      } else if (strategy === "collapse") {
        const cx = width / 2;
        const cy = height / 2;

        const arriving = travel >= 0.5;

        const radius = arriving
          ? smoothstep((travel - 0.5) * 2)
          : 1 - smoothstep(travel * 2);

        const anchorX = arriving
          ? destinationX
          : sourceX;

        const twist =
          Math.sin(Math.PI * radius) * 0.35;

        x = cx + (anchorX - cx) * radius;

        y =
          cy +
          (particle.y - cy) * radius +
          particle.seedY *
            height *
            0.12 *
            twist;

      /* ------------------------------------------------------
         E. EXISTING CINEMATIC STRATEGIES
         ------------------------------------------------------ */

      } else {
        const offset = strategyOffset(
          strategy,
          {
            ...particle,
            x: mirroredX,
          },
          width,
          height,
          travel
        );

        x =
          mirroredX +
          scatterX +
          offset.x;

        y =
          particle.y +
          scatterY +
          arc +
          offset.y;
      }

      /* Brighter image regions generate
         more prominent ASCII characters. */

      context.globalAlpha = clamp(

        dissolve *

        (
          0.25 +
          particle.brightness * 1.8
        )

      );

      /*
       * Adopt the shared environment accent near
       * the midpoint of the fusion transition.
       *
       * Restore the original sampled image colours
       * before the background settles.
       */

      context.fillStyle =
        isFusion && fusionStrength > 0.5
          ? fusionColor
          : particle.color;

      context.fillText(

        particle.character,

        x,

        y

      );

    }

    /* ========================================================
       FOREGROUND TEXT PARTICLES
       ======================================================== */

    const text = textParticlesRef?.current;

    if (text) {

      /* ======================================================
         A. UNIFIED ASCII FUSION

         Render outgoing and incoming text particles
         together around the transition midpoint.

         Both groups use the same spatial field as
         the background image particles.
         ====================================================== */

      if (isTransitioning && (isFusion || strategy === "assembly")) {

        /*
         * Outgoing text remains visible as particles
         * until the shared field has formed.
         */

        const outgoingAlpha =
          smoothstep(progress / 0.18) *
          (
            1 -
            smoothstep(
              (progress - 0.40) / 0.20
            )
          );

        /*
         * Incoming text particles gradually replace
         * outgoing particles within the shared field.
         */

        const incomingAlpha =
          smoothstep(
            (progress - 0.40) / 0.20
          ) *
          (
            1 -
            smoothstep(
              (progress - 0.82) / 0.18
            )
          );

        /*
         * Match the background character size
         * near the midpoint of the transition.
         */

        const textFontSize = lerp(
          6,
          CONFIG.fusionFontSize,
          fusionStrength
        );

        context.font =
          `${textFontSize}px monospace`;

        /*
         * Both groups use identical colour,
         * movement and opacity calculations.
         */

        const groups = [
          {
            particles: text.outgoing || [],
            alpha: outgoingAlpha,
            incoming: false,
          },
          {
            particles: text.incoming || [],
            alpha: incomingAlpha,
            incoming: true,
          },
        ];

        for (const group of groups) {
          if (group.alpha < 0.001) {
            continue;
          }

          for (const particle of group.particles) {

            // Travel from the source side to the destination side.
            const flip = fromMirrored !== toMirrored;
            const oppositeX = flip ? width - particle.x : particle.x;
            const position = getFusionPosition(
              particle,
              group.incoming ? oppositeX : particle.x,
              group.incoming ? particle.x : oppositeX,
              width,
              height,
              progress,
              strategy,
              environment
            );

            /*
             * Reduce the foreground intensity near
             * the midpoint so text particles blend
             * naturally with the background field.
             */

            const intensity = lerp(
              1,
              0.65,
              fusionStrength
            );

            context.globalAlpha = clamp(
              group.alpha *
              particle.brightness *
              intensity
            );

            context.fillStyle =
              fusionStrength > 0.5
                ? fusionColor
                : particle.color;

            context.fillText(
              particle.character,
              position.x,
              position.y
            );
          }
        }

      /* ======================================================
         B. EXISTING FOREGROUND TRANSITIONS

         Preserve the original behaviour when moving
         between cinematic artwork and grain scenes.
         ====================================================== */

      } else {
        const incoming = progress >= 0.5;

        const local = incoming
          ? (1 - progress) * 2
          : progress * 2;

        const spread = smoothstep(
          (local - 0.36) / 0.64
        );

        const alpha =
          smoothstep(local / 0.3) *
          (
            1 -
            smoothstep(
              (local - 0.7) / 0.3
            )
          );

        context.font = "6px monospace";

        const particles = incoming
          ? text.incoming || []
          : text.outgoing || [];

        for (const particle of particles) {

          const offset = strategy === "collapse"
            ? {
                x:
                  (width / 2 - particle.x) *
                  spread,

                y:
                  (height / 2 - particle.y) *
                  spread,
              }
            : strategyOffset(
                strategy,
                particle,
                width,
                height,
                spread * 0.5
              );

          context.globalAlpha =
            alpha * particle.brightness;

          context.fillStyle =
            particle.color;

          context.fillText(
            particle.character,

            particle.x +
              particle.seedX *
                110 *
                spread +
              offset.x,

            particle.y +
              particle.seedY *
                75 *
                spread +
              offset.y
          );
        }
      }
    }

    /*
     * Reset the Canvas opacity after rendering
     * so the next frame starts with a clean state.
     */

    context.globalAlpha = 1;

  }


  /* ========================================
     Animation Frame Scheduling

     Combine multiple scroll updates into
     a single browser animation frame.
  ======================================== */

  const renderRef = useRef(renderParticles);
  renderRef.current = renderParticles;

  function scheduleRender() {

    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(
      () => {

        frameRef.current = null;

        renderRef.current();

      }
    );

  }


  /* ========================================
     Subscribe to Motion Scroll Updates
  ======================================== */

  useMotionValueEvent(

    scrollProgress,

    "change",

    scheduleRender

  );

  /* ==========================================================
     REDRAW WHEN SCENE CONFIGURATION CHANGES
     ========================================================== */

  /*
   * MotionValue events only fire when progress changes.
   *
   * Persistent grain must also redraw when the active
   * scene changes, even if progress is already zero.
   */

  useEffect(() => {
    scheduleRender();
  }, [
    fromBackground,
    toBackground,
    fromMirrored,
    toMirrored,
    isTransitioning,
    strategy,
  ]);

  /* ========================================
     Image Loading and Canvas Initialisation
  ======================================== */

  useEffect(() => {

    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    contextRef.current = context;

    readyRef.current = false;

    onReady?.(false);

    particlesRef.current = [];

    let disposed = false;

    const image = new Image();


    /* ========================================
       Build or Rebuild the Particle Pool
    ======================================== */

    function buildParticles() {

      if (
        disposed ||
        !image.naturalWidth
      ) {

        return;

      }

      const width = Math.round(
        canvas.clientWidth
      );

      const height = Math.round(
        canvas.clientHeight
      );

      if (!width || !height) return;


      /* Limit physical pixel density to
         balance sharpness and performance. */

      const pixelRatio = Math.min(

        window.devicePixelRatio || 1,

        CONFIG.maxPixelRatio

      );

      canvas.width = Math.round(
        width * pixelRatio
      );

      canvas.height = Math.round(
        height * pixelRatio
      );

      context.setTransform(

        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0

      );

      dimensionsRef.current = {

        width,

        height,

      };


      try {

        particlesRef.current = sampleImage(

          image,

          width,

          height,

          environment.position

        );

        readyRef.current = true;

        onReady?.(true);

        scheduleRender();

      } catch (error) {

        /* Keep the normal image visible
           if pixel sampling fails. */

        readyRef.current = false;

        onReady?.(false);

        console.error(

          "ASCII Mirror: sampling failed.",

          error

        );

      }

    }


    /* ========================================
       Responsive Canvas
    ======================================== */

    const resizeObserver =
      new ResizeObserver(buildParticles);

    resizeObserver.observe(canvas);


    image.onload = buildParticles;

    image.onerror = () => {

      if (disposed) return;

      readyRef.current = false;

      onReady?.(false);

      console.error(

        "ASCII Mirror: image failed to load.",

        environment.image

      );

    };

    image.src = environment.image;


    /* ========================================
       Resource Cleanup

       Runs when the environment changes
       or the component is unmounted.
    ======================================== */

    return () => {

      disposed = true;

      readyRef.current = false;

      resizeObserver.disconnect();

      image.onload = null;

      image.onerror = null;

      if (frameRef.current !== null) {

        cancelAnimationFrame(
          frameRef.current
        );

        frameRef.current = null;

      }

      particlesRef.current = [];

      context.clearRect(

        0,

        0,

        dimensionsRef.current.width,

        dimensionsRef.current.height

      );

    };

  }, [
    environment.id,
    environment.image,
    environment.position,
    scrollProgress,
    onReady,
  ]);


  /* ========================================
     Canvas Output
  ======================================== */

  return (

    <canvas

      ref={canvasRef}

      className="ascii-mirror-canvas"

      aria-hidden="true"

    />

  );

}

export default AsciiMirror;
