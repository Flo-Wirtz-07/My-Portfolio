/* ============================================================
   BR.10 — SCENE INDICATOR
   ============================================================

   A persistent navigation control that connects all
   portfolio scenes while retaining the original
   circular scroll wheel.

   ============================================================ */

import { pageOrder } from "../../data/navigation";

import "./SceneIndicator.css";

/* ============================================================
   01. CONTEXTUAL LABELS
   ============================================================ */

/*
 * Each scene has its own forward and backward labels.
 *
 * These describe the journey instead of displaying
 * conventional page names.
 */

/* ============================================================
   01. CONTEXTUAL LABELS

   Labels guide visitors through the story rather
   than displaying conventional page names.
   ============================================================ */

const sceneLabels = {

  home: {
    previous: "",
    next: "Discover my story",
  },

  about: {
    previous: "Back to the beginning",
    next: "Where it all began",
  },

  origin: {
    previous: "Revisit the introduction",
    next: "Discover the craft",
  },

  experience: {
    previous: "Back to my roots",
    next: "Beyond the desk",
  },

  beyond: {
    previous: "Back to the craft",
    next: "Meet the human",
  },

  profile: {
    previous: "Beyond the code",
    next: "Explore my creations",
  },

  projects: {
    previous: "Meet the creator",
    next: "Dive a little deeper",
  },

  exhibition: {
    previous: "Revisit the ideas",
    next: "Behind the code",
  },

  github: {
    previous: "Revisit the creations",
    next: "Back to the beginning",
  },
};

/* ============================================================
   02. MAIN COMPONENT
   ============================================================ */

export default function SceneIndicator({
  activePage = "home",
  onNavigate,
  disabled = false,
}) {
  /* Find the current scene in the navigation sequence. */

  const currentIndex = pageOrder.indexOf(activePage);

  const isHome = activePage === "home";

  const labels =
    sceneLabels[activePage] ?? sceneLabels.home;

  /* Resolve the previous and next destinations. */

  const previousPage =
    currentIndex > 0
      ? pageOrder[currentIndex - 1]
      : null;

  const nextPage =
    pageOrder[currentIndex + 1] ?? "home";

  /* ==========================================================
     03. NAVIGATION HANDLERS
     ========================================================== */

  function navigatePrevious() {
    if (disabled || !previousPage) return;

    onNavigate(previousPage);
  }

  function navigateNext() {
    if (disabled) return;

    onNavigate(nextPage);
  }

  /* ==========================================================
     04. HOME INDICATOR
     ========================================================== */

  /*
   * Home retains its original appearance and behaviour.
   *
   * The entire indicator remains clickable because
   * there is no previous scene.
   */

  if (isHome) {
    return (
      <button
        type="button"
        className="hero-scroll-indicator scene-indicator is-home"
        aria-label={labels.next}
        disabled={disabled}
        onClick={navigateNext}
      >
        <span
          className="hero-scroll-mouse"
          aria-hidden="true"
        >
          <span className="hero-scroll-wheel" />
        </span>

        <span className="hero-scroll-label">
          {labels.next}
        </span>

        <svg
          className="hero-scroll-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    );
  }

  /* ==========================================================
     05. BIDIRECTIONAL INDICATOR
     ========================================================== */

  return (
    <div
      className="hero-scroll-indicator scene-indicator is-bidirectional"
      role="group"
      aria-label="Scene navigation"
    >
      <div className="hero-scroll-mouse">

        {/* Original circular ball. */}

        <span
          className="hero-scroll-wheel"
          aria-hidden="true"
        />

        {/* Upper half — previous scene. */}

        <button
          type="button"
          className="scene-hit-area scene-hit-previous"
          aria-label={labels.previous}
          title={labels.previous}
          disabled={disabled}
          onClick={navigatePrevious}
        />

        {/* Lower half — next scene. */}

        <button
          type="button"
          className="scene-hit-area scene-hit-next"
          aria-label={labels.next}
          title={labels.next}
          disabled={disabled}
          onClick={navigateNext}
        />

      </div>

      {/* Both labels share the same physical space. */}

      <div
        className="hero-scroll-label scene-labels"
        aria-hidden="true"
      >
        <span className="scene-label-next">
          {labels.next}
        </span>

        <span className="scene-label-previous">
          {labels.previous}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   END OF SCENE INDICATOR
   ============================================================ */