/* ============================================================
   BR.10 — CHAPTER ENGINE
   ============================================================

   RESPONSIBILITIES
   ------------------------------------------------------------
   01. Manage the seven portfolio scenes.
   02. Handle mouse, keyboard and touch navigation.
   03. Coordinate cinematic and ASCII grain backgrounds.
   04. Capture foreground text for particle transitions.
   05. Preserve persistent navigation controls.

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

import { Cloud, Code2, Fingerprint } from "lucide-react";

import Hero from "../hero/Hero";

import SceneIndicator from "../navigation/SceneIndicator";

import AsciiMirror, {
  captureTextParticles,
} from "../ascii/AsciiMirror";

import { useEnvironment } from "../../hooks/useEnvironment";

import { pageOrder, getChapterAnimation } from "../../data/navigation";

import "./About.css";

/* ============================================================
   01. ENGINE CONFIGURATION
   ============================================================ */

const CONFIG = {
  transitionDuration: 1.5,

  wheelThreshold: 65,

  wheelResetDelay: 180,

  navigationCooldown: 300,

  swipeThreshold: 65,
};

/* ============================================================
   02. TEMPORARY SCENE CONTENT
   ============================================================ */

/*
 * These are temporary introductions.
 *
 * Each scene will receive its own detailed design
 * during the upcoming development phases.
 */

/* Identity content is separate from the transition controller. */
const IDENTITIES = [
  { label: "Engineer", icon: Cloud, title: "Making the cloud work.", description: "Cloud Operations Engineer at Fidelity International, working with Microsoft Azure.", tags: ["Microsoft Azure", "Cloud Operations", "Reliability"] },
  { label: "Builder", icon: Code2, title: "Turning curiosity into code.", description: "Exploring software engineering, automation and system design through hands-on projects.", tags: ["Software Development", "Automation", "System Design"] },
  { label: "Human", icon: Fingerprint, title: "More than a job title.", description: "Football enthusiast, lifelong learner and a curious mind.", tags: ["Football", "Creativity", "Curiosity"] },
];

/* Local state changes the selected identity without navigating scenes. */
function IdentityExplorer() {
  const [selected, setSelected] = useState(0);
  const identity = IDENTITIES[selected];

  return (
    <aside className="identity-explorer" aria-label="Explore my identity">
      <p className="identity-kicker">IDENTITY / 0{selected + 1}</p>
      <div className="identity-options" role="group" aria-label="Choose an identity">
        {IDENTITIES.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="identity-detail" aria-live="polite">
        <h3>{identity.title}</h3>
        <p>{identity.description}</p>
        <ul>
          {identity.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </aside>
  );
}

const COPY = {
  about: [
    "CHAPTER 01 / ABOUT ME",
    "Human, after all.",
    "Behind every line of code, there’s a story worth telling.",
  ],
  origin: [
    "01 / THE ORIGIN",
    "Where it began.",
    "From Bhubaneswar to a world of endless possibilities.",
  ],
  experience: [
    "02 / THE CRAFT",
    "The craft.",
    "Building, operating and evolving in the cloud.",
  ],
  beyond: [
    "03 / BEYOND THE CODE",
    "More than code.",
    "Football, curiosity and everything in between.",
  ],
  profile: [
    "BR.10 / PERSONAL PROFILE",
    "Bishal Ray.",
    "Different pitch. Same passion.",
  ],
  projects: [
    "CHAPTER 02 / SELECTED WORK",
    "Selected work.",
    "Ideas, architecture and engineering.",
  ],
  exhibition: [
    "01 / PROJECT EXHIBITION",
    "Ideas in motion.",
    "A closer look at the things I build.",
  ],
  github: [
    "02 / GITHUB ACTIVITY",
    "Behind the code.",
    "Learning, experimenting and building in public.",
  ],
};

/* ============================================================
   03. PARTICLE CAPTURE SELECTORS
   ============================================================ */

/*
 * Only foreground content participates in text
 * reconstruction.
 *
 * The persistent SceneIndicator is intentionally
 * excluded from this selector.
 */

const HERO_TEXT =
  ".hero-content, " +
  ".hero-environment, " +
  ".hero-signature";

/* ============================================================
   04. UTILITY FUNCTIONS
   ============================================================ */

/* Smooth acceleration and deceleration. */

const smooth = (t) => t * t * (3 - 2 * t);

/*
 * Resolve the elements that should become particles
 * when entering or leaving a particular scene.
 */

function getSceneSelector(page) {
  return page === "home"
    ? HERO_TEXT
    : `[data-shift-page="${page}"]`;
}

/*
 * Preserve normal interaction with form controls
 * and editable content.
 */

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) {
    return false;
  }

  return Boolean(
    target.closest(
      "input, textarea, select, button, a, " +
      "[contenteditable='true'], [role='dialog']"
    )
  );
}

/*
 * Allow independently scrollable content to consume
 * wheel gestures until it reaches its own boundary.
 *
 * This will be useful for project case studies and
 * professional experience content later.
 */

function canScrollInternally(target, direction) {
  let element =
    target instanceof Element ? target : null;

  while (
    element &&
    element !== document.body &&
    element !== document.documentElement
  ) {
    const overflow =
      getComputedStyle(element).overflowY;

    const scrollable =
      /auto|scroll/.test(overflow) &&
      element.scrollHeight > element.clientHeight + 3;

    if (scrollable) {
      const canScrollDown =
        element.scrollTop + element.clientHeight <
        element.scrollHeight - 3;

      const canScrollUp = element.scrollTop > 3;

      if (
        direction > 0
          ? canScrollDown
          : canScrollUp
      ) {
        return true;
      }
    }

    element = element.parentElement;
  }

  return false;
}

/* ============================================================
   05. MAIN CHAPTER CONTROLLER
   ============================================================ */

export default function About({
  requestedPage,
  pageConfig,
  onNavigate,
}) {
  const { environment } = useEnvironment();

  const reduced = useReducedMotion();

  /* ==========================================================
     05.1. SCENE STATE
     ========================================================== */

  /*
   * active:
   * The scene currently displayed.
   *
   * requestedPage:
   * The destination requested through the URL hash.
   *
   * flight:
   * The source and destination of an active transition.
   */

  const [active, setActive] = useState(requestedPage);

  const [flight, setFlight] = useState(null);

  const [ready, setReady] = useState(false);

  /* Shared animation progress, between zero and one. */

  const progress = useMotionValue(0);

  /* References avoid unnecessary React re-renders. */

  const sceneRef = useRef(null);

  const textParticlesRef = useRef(null);

  const wheelState = useRef({
    total: 0,
    last: 0,
    blockedUntil: 0,
  });

  const touchState = useRef(null);

  /* ==========================================================
     05.2. SOURCE AND DESTINATION CONFIGURATION
     ========================================================== */

  const from = flight?.from ?? active;

  const to = flight?.to ?? active;

  const fromMirrored = pageConfig[from].mirrored;

  const toMirrored = pageConfig[to].mirrored;

  const fromBackground = pageConfig[from].background;

  const toBackground = pageConfig[to].background;

  const fromGrain = fromBackground === "grain";

  const toGrain = toBackground === "grain";

  const navigationLocked =
    Boolean(flight) || requestedPage !== active;

  /* ==========================================================
     05.3. MOUSE, KEYBOARD AND TOUCH NAVIGATION
     ========================================================== */

  useEffect(() => {
    /*
     * All input methods use the same navigation
     * function to maintain consistent scene ordering.
     */

    function navigateRelative(direction) {
      if (navigationLocked) return;

      const now = performance.now();

      if (now < wheelState.current.blockedUntil) {
        return;
      }

      const currentIndex = pageOrder.indexOf(active);

      const destination =
        pageOrder[currentIndex + direction];

      /* Stop at the beginning and end of the journey. */

      if (!destination) return;

      wheelState.current.total = 0;

      wheelState.current.blockedUntil =
        now +
        (reduced
          ? CONFIG.navigationCooldown
          : CONFIG.transitionDuration * 1000 +
            CONFIG.navigationCooldown);

      onNavigate(destination);
    }

    /* --------------------------------------------------------
       A. MOUSE WHEEL
       -------------------------------------------------------- */

    function handleWheel(event) {
      /*
       * Ignore browser zoom gestures and predominantly
       * horizontal trackpad gestures.
       */

      if (
        event.ctrlKey ||
        event.defaultPrevented ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;

      if (!delta) return;

      const direction = Math.sign(delta);

      if (
        canScrollInternally(event.target, direction)
      ) {
        return;
      }

      event.preventDefault();

      const now = performance.now();

      const state = wheelState.current;

      if (
        navigationLocked ||
        now < state.blockedUntil
      ) {
        state.total = 0;
        return;
      }

      /*
       * Reset accumulated movement after a pause
       * or a change in scroll direction.
       */

      if (
        now - state.last > CONFIG.wheelResetDelay ||
        Math.sign(state.total) !== direction
      ) {
        state.total = 0;
      }

      state.last = now;

      state.total += delta;

      /*
       * Accumulation prevents small trackpad movements
       * from triggering unintended scene changes.
       */

      if (
        Math.abs(state.total) >= CONFIG.wheelThreshold
      ) {
        state.total = 0;

        navigateRelative(direction);
      }
    }

    /* --------------------------------------------------------
       B. KEYBOARD
       -------------------------------------------------------- */

    function handleKeyDown(event) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isInteractiveTarget(event.target)
      ) {
        return;
      }

      const directions = {
        ArrowDown: 1,
        PageDown: 1,
        ArrowUp: -1,
        PageUp: -1,
      };

      const direction = directions[event.key];

      if (!direction) return;

      if (
        canScrollInternally(event.target, direction)
      ) {
        return;
      }

      event.preventDefault();

      navigateRelative(direction);
    }

    /* --------------------------------------------------------
       C. MOBILE TOUCH GESTURES
       -------------------------------------------------------- */

    function handleTouchStart(event) {
      if (
        navigationLocked ||
        event.touches.length !== 1 ||
        isInteractiveTarget(event.target)
      ) {
        touchState.current = null;
        return;
      }

      const touch = event.touches[0];

      touchState.current = {
        x: touch.clientX,
        y: touch.clientY,
        target: event.target,
      };
    }

    function handleTouchEnd(event) {
      const start = touchState.current;

      touchState.current = null;

      if (
        !start ||
        !event.changedTouches.length
      ) {
        return;
      }

      const touch = event.changedTouches[0];

      const deltaX = start.x - touch.clientX;

      const deltaY = start.y - touch.clientY;

      /*
       * Ignore horizontal gestures and short taps.
       */

      if (
        Math.abs(deltaY) < CONFIG.swipeThreshold ||
        Math.abs(deltaY) <= Math.abs(deltaX)
      ) {
        return;
      }

      const direction = Math.sign(deltaY);

      if (
        canScrollInternally(start.target, direction)
      ) {
        return;
      }

      navigateRelative(direction);
    }

    function handleTouchCancel() {
      touchState.current = null;
    }

    /* Register browser event listeners. */

    window.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "touchstart",
      handleTouchStart,
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      handleTouchEnd,
      { passive: true }
    );

    window.addEventListener(
      "touchcancel",
      handleTouchCancel
    );

    /*
     * Cleanup prevents duplicate listeners whenever
     * the active scene changes.
     */

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel
      );

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "touchstart",
        handleTouchStart
      );

      window.removeEventListener(
        "touchend",
        handleTouchEnd
      );

      window.removeEventListener(
        "touchcancel",
        handleTouchCancel
      );
    };
  }, [
    active,
    navigationLocked,
    onNavigate,
    reduced,
  ]);

  /* ==========================================================
     05.4. BACKGROUND ANIMATION VALUES
     ========================================================== */

  /*
   * Cinematic to cinematic:
   * Fade out, migrate particles, fade back in.
   */

  const cinematicOpacity = useTransform(
    progress,
    [0, 0.23, 0.77, 1],
    [1, 0, 0, 1],
    { ease: smooth }
  );

  /*
   * Cinematic to grain:
   * Fade out without restoring the artwork.
   */

  const dissolveOpacity = useTransform(
    progress,
    [0, 0.23, 1],
    [1, 0, 0],
    { ease: smooth }
  );

  /*
   * Grain to cinematic:
   * Restore artwork during the final stage.
   */

  const reconstructOpacity = useTransform(
    progress,
    [0, 0.77, 1],
    [0, 0, 1],
    { ease: smooth }
  );

  /*
   * Switch the orientation while the cinematic
   * artwork is invisible.
   */

  const orientation = useTransform(
    progress,
    (p) =>
      (p < 0.5 ? fromMirrored : toMirrored)
        ? -1
        : 1
  );

  /* ==========================================================
     05.5. FOREGROUND ANIMATION VALUES
     ========================================================== */

  const outgoingOpacity = useTransform(
    progress,
    [0, 0.18, 1],
    [1, 0, 0],
    { ease: smooth }
  );

  const incomingOpacity = useTransform(
    progress,
    [0, 0.82, 1],
    [0, 0, 1],
    { ease: smooth }
  );

  /* ==========================================================
     05.6. PREPARE A SCENE TRANSITION
     ========================================================== */

  useLayoutEffect(() => {
    /*
     * Wait for the current transition to finish
     * before processing another requested destination.
     */

    if (
      flight ||
      requestedPage === active ||
      !pageConfig[requestedPage]
    ) {
      return;
    }

    /*
     * Reduced-motion users receive an immediate
     * scene change instead of particle migration.
     *
     * Also provide a fallback if the image canvas
     * has not finished initialising.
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
    pageConfig,
  ]);

  /* ==========================================================
     05.7. CAPTURE TEXT AND EXECUTE ASCII SHIFT
     ========================================================== */

  useLayoutEffect(() => {
    if (!flight) return;

    const scene = sceneRef.current;

    try {
      /*
       * Sample both outgoing and incoming text
       * from their actual DOM positions.
       */

      textParticlesRef.current = {
        outgoing: captureTextParticles(
          scene,
          getSceneSelector(flight.from)
        ),

        incoming: captureTextParticles(
          scene,
          getSceneSelector(flight.to)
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
     * A single MotionValue drives every animation
     * in the scene.
     */

    const animation = animate(progress, 1, {
      duration: reduced
        ? 0
        : CONFIG.transitionDuration,

      ease: "linear",

      onComplete: () => {
        wheelState.current.blockedUntil =
          performance.now() +
          CONFIG.navigationCooldown;

        textParticlesRef.current = null;

        setActive(flight.to);

        setFlight(null);
      },
    });

    return () => animation.stop();
  }, [
    flight,
    progress,
    reduced,
  ]);

  /* ==========================================================
     05.8. RESET TRANSITION PROGRESS
     ========================================================== */

  useLayoutEffect(() => {
    if (!flight) {
      progress.set(0);
    }
  }, [flight, progress]);

  /* ==========================================================
     05.9. RESOLVE SCENE VISIBILITY
     ========================================================== */

  function opacityFor(page) {
    if (!flight) {
      return page === active ? 1 : 0;
    }

    if (page === flight.from) {
      return outgoingOpacity;
    }

    if (page === flight.to) {
      return incomingOpacity;
    }

    return 0;
  }

  const visiblePages = [
    ...new Set([from, to]),
  ].filter((page) => page !== "home");

  const heroVisible =
    from === "home" || to === "home";

  /* ==========================================================
     05.10. RESOLVE BACKGROUND MODE
     ========================================================== */

  /*
   * Select the correct artwork animation according
   * to the source and destination background types.
   */

  let artworkOpacity =
    pageConfig[active].background === "grain"
      ? 0
      : 1;

  if (flight) {
    if (fromGrain && toGrain) {
      artworkOpacity = 0;
    } else if (fromGrain) {
      artworkOpacity = reconstructOpacity;
    } else if (toGrain) {
      artworkOpacity = dissolveOpacity;
    } else {
      artworkOpacity = cinematicOpacity;
    }
  }

  const artworkStyle = {
    opacity: artworkOpacity,

    scaleX: flight
      ? orientation
      : pageConfig[active].mirrored
        ? -1
        : 1,
  };

  /* ==========================================================
     06. COMPONENT RENDERING
     ========================================================== */

  return (
    <section
      className="shift-page"
      aria-label="Portfolio scene"
      data-active-page={active}
    >
      <div
        ref={sceneRef}
        className="shift-scene"
      >
        {/* ==================================================
            SHARED CINEMATIC ARTWORK AND HOME CONTENT
            ================================================== */}

        <Hero
          backgroundStyle={artworkStyle}
          overlayStyle={artworkStyle}
          foregroundStyle={{
            opacity: opacityFor("home"),

            visibility: heroVisible
              ? "visible"
              : "hidden",

            pointerEvents:
              !navigationLocked && active === "home"
                ? "auto"
                : "none",
          }}
        />

        {/* ==================================================
            DESTINATION FOREGROUND CONTENT
            ================================================== */}

        {visiblePages.map((page) => (
          <motion.div
            key={page}
            data-shift-page={page}
            className={[
              "shift-copy",
              pageConfig[page].mirrored
                ? "is-mirrored"
                : "",
            ].filter(Boolean).join(" ")}
            inert={navigationLocked}
            style={{
              opacity: opacityFor(page),

              pointerEvents: navigationLocked
                ? "none"
                : "auto",
            }}
          >
            <div className="scene-editorial">
              <span className="genesis-eyebrow">
                {COPY[page][0]}
              </span>

              <h2 className="genesis-title">
                {page === "about" ? (
                  <>
                    <span>Human,</span>
                    <span>after all.</span>
                  </>
                ) : COPY[page][1]}
              </h2>

              {/* Opening-only editorial divider. */}
              {page === "about" && (
                <div className="about-opening-divider" aria-hidden="true" />
              )}

              <p className="genesis-description">
                {COPY[page][2]}
              </p>

              {/* Chapter progress is informational, not a navigation control. */}
              {page === "about" && (
                <div className="about-opening-progress">
                  <span>01 / 05 — THE JOURNEY</span>
                  <div className="about-opening-track" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <span key={index} className={index === 0 ? "is-current" : ""} />
                    ))}
                  </div>
                </div>
              )}
            </div>
            {page === "about" && <IdentityExplorer />}
          </motion.div>
        ))}

        {/* ==================================================
            SHARED ASCII PARTICLE ENGINE
            ================================================== */}

        <div
          className={[
            "shift-particle-layer",
            flight ? "is-transitioning" : "",
          ].filter(Boolean).join(" ")}
          aria-hidden="true"
        >
          <AsciiMirror
            environment={environment}
            scrollProgress={progress}
            onReady={setReady}
            strategy={getChapterAnimation(to)}
            fromMirrored={fromMirrored}
            toMirrored={toMirrored}
            fromBackground={fromBackground}
            toBackground={toBackground}
            isTransitioning={Boolean(flight)}
            textParticlesRef={textParticlesRef}
          />
        </div>

        {/* ==================================================
            PERSISTENT SCENE NAVIGATION
            ================================================== */}

        <SceneIndicator
          key={active}
          activePage={active}
          onNavigate={onNavigate}
          disabled={navigationLocked}
        />
      </div>
    </section>
  );
}

/* ============================================================
   END OF CHAPTER ENGINE
   ============================================================ */