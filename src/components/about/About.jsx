/* ============================================================
   COMPONENT: ASCII SHIFT NAVIGATION CONTROLLER
   FILE: About.jsx
   PROJECT: BR.10 — Beyond the Binary
   ============================================================

   PURPOSE
   ------------------------------------------------------------
   Controls navigation between the independent portfolio
   destinations while maintaining a shared animated scene.

   RESPONSIBILITIES
   ------------------------------------------------------------
   1. Manage the active portfolio destination.
   2. Coordinate ASCII particle transitions.
   3. Preserve environment artwork and orientation.
   4. Handle wheel-based navigation at page boundaries.
   5. Render additional Home page content outside the canvas.

   ============================================================ */


/* ============================================================
   01. EXTERNAL LIBRARY IMPORTS
   ============================================================ */

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";


/* ============================================================
   02. INTERNAL COMPONENT IMPORTS
   ============================================================ */

import Hero from "../hero/Hero";

import SceneIndicator from "../navigation/SceneIndicator";


import AsciiMirror, {
  captureTextParticles,
} from "../ascii/AsciiMirror";


/* ============================================================
   03. HOOKS & CONFIGURATION
   ============================================================ */

import { useEnvironment } from "../../hooks/useEnvironment";

import { pageOrder } from "../../data/navigation";


/* ============================================================
   04. STYLESHEET IMPORTS
   ============================================================ */

import "./About.css";


/* ============================================================
   05. PAGE CONTENT CONFIGURATION
   ============================================================ */

/*
 * Temporary content for destinations that have not yet
 * received their complete page implementations.
 */

const COPY = {
  about: [
    "02 / ABOUT ME",
    "Bishal Ray.",
    "From Bhubaneswar to cloud engineering.",
  ],

  projects: [
    "03 / PROJECTS",
    "Selected work.",
    "Ideas, architecture and engineering.",
  ],
};


/*
 * Selects the Hero foreground elements that participate
 * in the ASCII text particle transition.
 */

const HERO_TEXT =
  ".hero-content, " +
  ".hero-environment, " +
  ".hero-signature";


/*
 * Smoothstep easing function.
 *
 * Produces gradual acceleration and deceleration
 * between normalised animation values of zero and one.
 */

const smooth = (t) => t * t * (3 - 2 * t);


/* ============================================================
   06. MAIN NAVIGATION CONTROLLER
   ============================================================ */

export default function About({
  requestedPage = "home",
  pageConfig,
  onNavigate,
}) {

  /* ==========================================================
     06.1. ENVIRONMENT & ACCESSIBILITY
     ========================================================== */

  const { environment } = useEnvironment();

  const reduced = useReducedMotion();


  /* ==========================================================
     06.2. DOM & ANIMATION REFERENCES
     ========================================================== */

  /*
   * References only the cinematic scene.
   *
   * Additional page content must remain outside this
   * element to preserve accurate particle measurements.
   */

  const sceneRef = useRef(null);

  const textParticlesRef = useRef(null);


  /* ==========================================================
     06.3. NAVIGATION STATE
     ========================================================== */

  /*
   * active:
   *   The destination currently displayed.
   *
   * flight:
   *   Describes an active transition between destinations.
   *
   * ready:
   *   Indicates whether the ASCII canvas is available.
   */

  const [active, setActive] = useState(requestedPage);

  const [flight, setFlight] = useState(null);

  const [ready, setReady] = useState(false);


  /*
   * MotionValue stores the transition progress without
   * triggering a React render on every animation frame.
   */

  const progress = useMotionValue(0);


  /*
   * Stores wheel-navigation information independently
   * of the React rendering lifecycle.
   */

  const wheelState = useRef({
    total: 0,
    last: 0,
    blockedUntil: 0,
  });


  /* ==========================================================
     06.4. WHEEL-BASED NAVIGATION
     ========================================================== */

  /*
   * Ordinary scrolling takes priority over navigation.
   *
   * A destination change occurs only when the visitor
   * attempts to scroll beyond the current page boundary.
   *
   * This allows the Home page to contain the Hero,
   * Tech Stack Marquee and future additional sections.
   */

  useEffect(() => {
    function handleWheel(event) {

      /* Ignore browser zoom and horizontal scrolling. */

      if (
        event.ctrlKey ||
        event.defaultPrevented ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      const now = performance.now();

      const state = wheelState.current;


      /*
       * Convert wheel movement into approximately
       * pixel-based units regardless of delta mode.
       */

      const delta =
        event.deltaY *
        (
          event.deltaMode === 1
            ? 16
            : event.deltaMode === 2
              ? window.innerHeight
              : 1
        );

      if (!delta) {
        return;
      }


      /*
       * Prevent additional navigation while a cinematic
       * transition is running or temporarily locked.
       */

      if (
        flight ||
        requestedPage !== active ||
        now < state.blockedUntil
      ) {
        if (event.cancelable) {
          event.preventDefault();
        }

        state.total = 0;

        return;
      }

      const down = delta > 0;


      /*
       * Preserve scrolling inside nested containers
       * whenever those containers can still scroll.
       */

      for (
        let el =
          event.target instanceof Element
            ? event.target
            : null;

        el && el !== document.body;

        el = el.parentElement
      ) {
        const overflow = getComputedStyle(el).overflowY;

        if (
          /auto|scroll/.test(overflow) &&
          el.scrollHeight > el.clientHeight + 2 &&
          (
            down
              ? el.scrollTop + el.clientHeight <
                el.scrollHeight - 2
              : el.scrollTop > 2
          )
        ) {
          return;
        }
      }


      /*
       * Determine whether the document has reached
       * its upper or lower scrolling boundary.
       */

      const root =
        document.scrollingElement ||
        document.documentElement;

      const atBoundary = down
        ? root.scrollTop + root.clientHeight >=
          root.scrollHeight - 3
        : root.scrollTop <= 3;


      /*
       * Allow normal document scrolling until the
       * visitor reaches the relevant boundary.
       */

      if (!atBoundary) {
        state.total = 0;

        return;
      }


      /*
       * Find the next destination using the configured
       * public navigation order.
       */

      const next =
        pageOrder[
          pageOrder.indexOf(active) + (down ? 1 : -1)
        ];

      if (!next) {
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }


      /*
       * Reset accumulated movement after a short pause
       * or when the scrolling direction changes.
       */

      if (
        now - state.last > 180 ||
        Math.sign(state.total) !== Math.sign(delta)
      ) {
        state.total = 0;
      }

      state.last = now;

      state.total += delta;


      /*
       * Require deliberate wheel movement before
       * triggering navigation.
       */

      if (Math.abs(state.total) < 65) {
        return;
      }

      state.total = 0;

      state.blockedUntil =
        now + (reduced ? 350 : 1800);

      onNavigate(next);
    }


    /*
     * passive:false allows preventDefault() to stop
     * native scrolling during cinematic transitions.
     */

    window.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );


    /* Remove the listener when dependencies change. */

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel
      );
    };

  }, [
    active,
    requestedPage,
    flight,
    reduced,
    onNavigate,
  ]);


  /* ==========================================================
     06.5. TRANSITION DESTINATIONS
     ========================================================== */

  const from = flight?.from ?? active;

  const to = flight?.to ?? active;

  const fromMirrored = pageConfig[from].mirrored;

  const toMirrored = pageConfig[to].mirrored;


  /* ==========================================================
     06.6. MOTION TRANSFORMATIONS
     ========================================================== */

  /*
   * Fade the environment artwork out before the
   * particle transition and restore it afterwards.
   */

  const backgroundOpacity = useTransform(
    progress,
    [0, 0.23, 0.77, 1],
    [1, 0, 0, 1],
    { ease: smooth }
  );


  /*
   * Change artwork orientation halfway through the
   * transition while the original image is hidden.
   */

  const orientation = useTransform(
    progress,
    (p) => (
      p < 0.5
        ? fromMirrored
        : toMirrored
    ) ? -1 : 1
  );


  /* Fade outgoing foreground content. */

  const outgoingOpacity = useTransform(
    progress,
    [0, 0.18, 1],
    [1, 0, 0],
    { ease: smooth }
  );


  /* Reveal incoming foreground content. */

  const incomingOpacity = useTransform(
    progress,
    [0, 0.82, 1],
    [0, 0, 1],
    { ease: smooth }
  );


  /* ==========================================================
     06.7. DESTINATION CHANGE HANDLER
     ========================================================== */

  /*
   * Queue the latest requested destination while an
   * existing transition is running.
   *
   * Reset the scroll position before capturing the
   * cinematic scene.
   */

  useLayoutEffect(() => {
    if (flight || requestedPage === active) {
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });


    /*
     * Use direct navigation when reduced motion is
     * requested or the ASCII canvas is unavailable.
     */

    if (reduced || !ready) {
      setActive(requestedPage);

      return;
    }

    progress.set(0);

    setFlight({
      from: active,
      to: requestedPage,
    });

  }, [
    requestedPage,
    active,
    flight,
    ready,
    reduced,
    progress,
  ]);


  /* ==========================================================
     06.8. ASCII PARTICLE TRANSITION
     ========================================================== */

  /*
   * Capture both outgoing and incoming text layouts.
   *
   * Incoming content remains mounted but transparent,
   * allowing its geometry to be measured accurately.
   */

  useLayoutEffect(() => {
    if (!flight) {
      return;
    }

    const scene = sceneRef.current;

    const selector = (page) =>
      page === "home"
        ? HERO_TEXT
        : `[data-shift-page="${page}"]`;

    try {
      textParticlesRef.current = {
        outgoing: captureTextParticles(
          scene,
          selector(flight.from)
        ),

        incoming: captureTextParticles(
          scene,
          selector(flight.to)
        ),
      };

    } catch (error) {
      console.error(
        "ASCII SHIFT: text capture failed",
        error
      );

      textParticlesRef.current = null;
    }


    /*
     * Animate the shared transition progress from
     * zero to one over the existing 1.5-second duration.
     */

    const animation = animate(progress, 1, {
      duration: reduced ? 0 : 1.5,

      ease: "linear",

      onComplete: () => {
        wheelState.current.blockedUntil =
          performance.now() + 300;

        setActive(flight.to);

        setFlight(null);

        textParticlesRef.current = null;
      },
    });

    return () => animation.stop();

  }, [
    flight,
    progress,
    reduced,
  ]);


  /* ==========================================================
     06.9. TRANSITION RESET
     ========================================================== */

  /*
   * Reset progress only after the final static layout
   * has been committed.
   */

  useLayoutEffect(() => {
    if (!flight) {
      progress.set(0);
    }

  }, [
    flight,
    progress,
  ]);


  /* ==========================================================
     06.10. DERIVED RENDERING VALUES
     ========================================================== */

  const opacityFor = (page) => {
    if (flight) {
      return page === from
        ? outgoingOpacity
        : page === to
          ? incomingOpacity
          : 0;
    }

    return page === active ? 1 : 0;
  };


  /*
   * Render only the destinations participating in
   * the current transition.
   */

  const visiblePages = [
    ...new Set([from, to]),
  ].filter((page) => page !== "home");

  const heroVisible =
    from === "home" || to === "home";


  /*
   * Preserve the shared environment artwork and its
   * destination-specific mirrored orientation.
   */

  const artworkStyle = {
    opacity:
      flight && ready
        ? backgroundOpacity
        : 1,

    scaleX:
      flight
        ? orientation
        : pageConfig[active].mirrored
          ? -1
          : 1,
  };


  /*
   * Additional Home page content is rendered only
   * after navigation has settled on Home.
   *
   * Keeping it outside the animated scene prevents
   * changes to the ASCII canvas dimensions.
   */




  /* ==========================================================
     07. COMPONENT RENDERING
     ========================================================== */

  return (
    <section
      className="shift-page"
      aria-label="Portfolio page"
    >

      {/* ====================================================
          CINEMATIC ASCII SHIFT SCENE

          Contains only the elements participating in
          the full-screen particle transition.
          ==================================================== */}

      <div
        ref={sceneRef}
        className="shift-scene"
      >

        {/* Approved Hero and shared environment artwork. */}

        <Hero
          backgroundStyle={artworkStyle}
          overlayStyle={artworkStyle}
          foregroundStyle={{
            opacity: opacityFor("home"),

            visibility:
              heroVisible ? "visible" : "hidden",

            pointerEvents:
              !flight && active === "home"
                ? "auto"
                : "none",
          }}
        />


        {/* ==================================================
            TEMPORARY DESTINATION CONTENT
            ================================================== */}

        {visiblePages.map((page) => (
          <motion.div
            key={page}
            data-shift-page={page}
            className={
              `shift-copy${
                pageConfig[page].mirrored
                  ? " is-mirrored"
                  : ""
              }`
            }
            inert={flight ? true : undefined}
            style={{
              opacity: opacityFor(page),

              pointerEvents:
                flight ? "none" : "auto",
            }}
          >
            <span className="genesis-eyebrow">
              {COPY[page][0]}
            </span>

            <h2 className="genesis-title">
              {COPY[page][1]}
            </h2>

            <p className="genesis-description">
              {COPY[page][2]}
            </p>
          </motion.div>
        ))}


        {/* ==================================================
            ASCII PARTICLE CANVAS
            ================================================== */}

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            pointerEvents: "none",
          }}
        >
          <AsciiMirror
            environment={environment}
            scrollProgress={progress}
            onReady={setReady}
            strategy={pageConfig[to].strategy}
            fromMirrored={fromMirrored}
            toMirrored={toMirrored}
            textParticlesRef={textParticlesRef}
          />
        </div>

        {/* ==================================================
            PERSISTENT SCENE INDICATOR

            Independent of the Hero foreground and ASCII
            particle reconstruction.
            ================================================== */}

        <SceneIndicator
          key={active}
          activePage={active}
          onNavigate={onNavigate}
          disabled={Boolean(flight)}
        />

      </div>


      {/* ====================================================
          ADDITIONAL HOME PAGE CONTENT

          Rendered outside the cinematic scene so that
          ordinary document scrolling remains available.

          Hidden during transitions and when viewing
          other portfolio destinations.
          ==================================================== */}

    </section>
  );
}


/* ============================================================
   END OF ASCII SHIFT NAVIGATION CONTROLLER
   ============================================================ */