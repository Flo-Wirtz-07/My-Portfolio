
/* ========================================
   BR.10 — ASCII Mirror Engine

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

  brightnessThreshold: 0.035,

  dissolveDuration: 0.23,

  travelStart: 0.18,

  travelEnd: 0.82,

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
   ASCII Mirror Component
======================================== */

function AsciiMirror({

  environment,

  scrollProgress,

  onReady,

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

    const dissolve =

      smoothstep(
        progress /
        CONFIG.dissolveDuration
      ) *

      smoothstep(
        (1 - progress) /
        CONFIG.dissolveDuration
      );


    /* Skip drawing when the original
       or mirrored image is fully visible. */

    if (dissolve < 0.001) return;


    /* ========================================
       Horizontal Mirror Progress
    ======================================== */

    const travel = smoothstep(

      (progress - CONFIG.travelStart) /

      (
        CONFIG.travelEnd -
        CONFIG.travelStart
      )

    );


    context.font = "9px monospace";

    context.textAlign = "center";

    context.textBaseline = "middle";


    /* ========================================
       Render Every Particle
    ======================================== */

    for (const particle of particlesRef.current) {

      const strength =

        dissolve *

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

      const destinationX =
        width - particle.x;

      const mirroredX = lerp(

        particle.x,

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

      const x = mirroredX + scatterX;

      const y =

        particle.y +

        scatterY +

        arc;


      /* Brighter image regions generate
         more prominent ASCII characters. */

      context.globalAlpha = clamp(

        dissolve *

        (
          0.25 +
          particle.brightness * 1.8
        )

      );

      context.fillStyle = particle.color;

      context.fillText(

        particle.character,

        x,

        y

      );

    }

    context.globalAlpha = 1;

  }


  /* ========================================
     Animation Frame Scheduling

     Combine multiple scroll updates into
     a single browser animation frame.
  ======================================== */

  function scheduleRender() {

    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(
      () => {

        frameRef.current = null;

        renderParticles();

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
