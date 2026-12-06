/* ============================================================
   COMPONENT: SOCIAL ORBIT
   FILE: SocialOrbit.jsx
   PROJECT: BR.10 — Beyond the Binary
   ============================================================

   PURPOSE
   ------------------------------------------------------------
   Provides an interactive social navigation menu attached
   to the personal chibi avatar in the portfolio navbar.

   Social media buttons expand from the avatar along a
   circular trajectory using CSS positioning and spring
   animations provided by Motion.

   FEATURES
   ------------------------------------------------------------
   1. Mouse-hover activation on desktop.
   2. Click-to-pin interaction.
   3. Touch-friendly activation on mobile devices.
   4. Staggered opening and closing animations.
   5. Environment-adaptive glass materials.
   6. Automatic dismissal on outside clicks.
   7. Keyboard navigation and Escape-key dismissal.
   8. Reduced-motion preference support.
   9. Configurable social links and brand colours.

   DEPENDENCIES
   ------------------------------------------------------------
   React
       Component state, DOM references and lifecycle effects.

   Motion
       Spring-based scale and opacity animations.

   LiquidGlass
       Reusable glass material for the personal avatar.

   socials.js
       Social platform configuration, URLs, colours and angles.

   SocialOrbit.css
       Orbit positioning, glass materials, interaction states
       and responsive dimensions.

   ============================================================ */


/* ============================================================
   01. EXTERNAL LIBRARY IMPORTS
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";


/* ============================================================
   02. INTERNAL COMPONENT IMPORTS
   ============================================================ */

import LiquidGlass from "../common/liquid-glass/LiquidGlass";


/* ============================================================
   03. ASSETS & CONFIGURATION
   ============================================================ */

import avatar from "../../assets/images/hero/avatar.png";
import { socialLinks } from "../../data/socials";


/* ============================================================
   04. STYLESHEET IMPORTS
   ============================================================ */

import "./SocialOrbit.css";


/* ============================================================
   05. ANIMATION CONFIGURATION
   ============================================================ */

/**
 * Spring configuration for individual social buttons.
 *
 * This configuration is intentionally local to SocialOrbit
 * so adjustments to the social menu do not affect other
 * portfolio animations.
 *
 * Spring parameters:
 *
 * stiffness:
 *   Determines how strongly the spring moves towards its
 *   target value. Higher values create faster movement.
 *
 * damping:
 *   Controls how quickly oscillations settle.
 *   Higher values generally reduce bouncing.
 *
 * mass:
 *   Represents the simulated weight of the animated object.
 *   Higher values generally create heavier, slower movement.
 */

const orbitSpring = {
  type: "spring",
  stiffness: 180,
  damping: 20,
  mass: 0.85,
};


/**
 * Delay between consecutive social button animations.
 *
 * CSS transitions use milliseconds, while Motion uses
 * seconds. Both values are derived from the same constant
 * to keep their animation sequences synchronised.
 */

const ORBIT_STAGGER_MS = 45;

const ORBIT_STAGGER_SECONDS = ORBIT_STAGGER_MS / 1000;


/**
 * Scale of an individual social button while collapsed.
 *
 * A small non-zero value allows the button to appear as
 * though it emerges from inside the avatar.
 */

const COLLAPSED_SCALE = 0.12;


/* ============================================================
   06. SOCIAL PLATFORM ICONS
   ============================================================ */

/**
 * Renders the SVG brand mark for a supported social platform.
 *
 * Inline SVG vectors are used instead of introducing another
 * icon library dependency.
 *
 * All icons share a 24 × 24 coordinate system, allowing
 * SocialOrbit.css to apply consistent sizing and alignment.
 *
 * Accessibility:
 * The SVG is decorative because the parent social link
 * already provides an accessible platform label.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.id - Unique social platform identifier.
 * @returns {JSX.Element} Social platform SVG icon.
 */

function SocialIcon({ id }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="orbit-icon"
    >
      {/* ----------------------------------------------------
          GitHub — Octocat brand mark
          ---------------------------------------------------- */}

      {id === "github" && (
        <path
          d="
            M12 0
            C5.37 0 0 5.37 0 12
            c0 5.3 3.44 9.8 8.21 11.39
            .6.11.82-.26.82-.58
            v-2.23
            c-3.34.73-4.04-1.42-4.04-1.42
            -.55-1.39-1.33-1.76-1.33-1.76
            -1.09-.74.08-.73.08-.73
            1.2.08 1.84 1.23 1.84 1.23
            1.07 1.83 2.81 1.3 3.49.99
            .11-.78.42-1.3.76-1.6
            -2.67-.3-5.47-1.33-5.47-5.93
            0-1.31.47-2.38 1.24-3.22
            -.12-.3-.54-1.52.12-3.17
            0 0 1.01-.32 3.3 1.23
            a11.5 11.5 0 0 1 6 0
            c2.29-1.55 3.3-1.23 3.3-1.23
            .66 1.65.24 2.87.12 3.17
            .77.84 1.24 1.91 1.24 3.22
            0 4.61-2.81 5.62-5.49 5.92
            .43.37.82 1.1.82 2.22
            v3.31
            c0 .32.22.69.83.57
            C20.56 21.8 24 17.3 24 12
            24 5.37 18.63 0 12 0
            Z
          "
        />
      )}

      {/* ----------------------------------------------------
          LinkedIn — Professional networking brand mark
          ---------------------------------------------------- */}

      {id === "linkedin" && (
        <path
          d="
            M4 3
            a2.3 2.3 0 1 0 0 4.6
            A2.3 2.3 0 0 0 4 3
            Z

            M2 9
            h4
            v13
            H2
            z

            m7 0
            h4
            v1.8
            c.8-1.3 2.2-2.1 4-2.1
            4.2 0 5 2.7 5 6.2
            V22
            h-4
            v-6.3
            c0-1.5 0-3.4-2.1-3.4
            s-2.5 1.6-2.5 3.3
            V22
            H9
            Z
          "
        />
      )}

      {/* ----------------------------------------------------
          X — Social networking brand mark
          ---------------------------------------------------- */}

      {id === "x" && (
        <path
          d="
            M18.9 2
            H22
            l-6.8 7.8
            L23.2 22
            h-6.3
            L12 14.6
            5.5 22
            H2.3
            l8.2-9.4
            L2.8 2
            h6.5
            l4.5 6.7
            L18.9 2
            Z

            m-1.1 18
            h1.7
            L8.3 3.9
            H6.5
            Z
          "
        />
      )}

      {/* ----------------------------------------------------
          Instagram — Camera outline brand mark
          ---------------------------------------------------- */}

      {id === "instagram" && (
        <>
          {/* Camera body and lens. */}

          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
            />

            <circle
              cx="12"
              cy="12"
              r="4"
            />
          </g>

          {/* Small camera indicator. */}

          <circle
            cx="17.5"
            cy="6.7"
            r="1"
          />
        </>
      )}

            {/* ----------------------------------------------------
          Email — Envelope outline

          Uses the same 24 × 24 SVG coordinate system as
          the existing social platform icons.

          The transparent interior and white outline
          preserve the appearance of the glass material.
          ---------------------------------------------------- */}

      {id === "email" && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Rounded rectangular envelope body. */}

          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="3"
          />

          {/* Folded envelope flap. */}

          <path d="M3 6L12 13L21 6" />
        </g>
      )}
    </svg>
  );
}


/* ============================================================
   07. ORBIT POSITIONING UTILITIES
   ============================================================ */

/**
 * Calculates the CSS custom properties for a social button.
 *
 * Each social platform defines an angle in socials.js.
 * That angle determines where the button appears along
 * the circular orbit surrounding the avatar.
 *
 * JavaScript's trigonometric functions accept radians,
 * so the configured angle must first be converted.
 *
 * Mathematical conversion:
 *
 * radians = degrees × PI / 180
 *
 * Cartesian coordinates:
 *
 * x = radius × cos(angle)
 * y = radius × sin(angle)
 *
 * This function supplies the normalised direction values.
 * The actual radius is defined responsively in CSS.
 *
 * @param {Object} social - Social platform configuration.
 * @param {number} index - Position in the social links array.
 * @returns {Object} CSS custom properties for the button.
 */

function getOrbitStyle(social, index) {
  /*
   * Convert the configured angle from degrees to radians.
   */

  const radians = (social.angle * Math.PI) / 180;

  /*
   * Calculate the normalised horizontal and vertical
   * directions of the button.
   *
   * In CSS coordinates:
   * Positive X moves towards the right.
   * Positive Y moves downwards.
   */

  const orbitX = Math.cos(radians);
  const orbitY = Math.sin(radians);

  /*
   * Opening animations follow the original array order.
   *
   * Example for four social buttons:
   * 0ms, 45ms, 90ms, 135ms.
   */

  const openingDelay = index * ORBIT_STAGGER_MS;

  /*
   * Closing animations follow the reverse array order.
   *
   * Example for four social buttons:
   * 135ms, 90ms, 45ms, 0ms.
   */

  const closingDelay =
    (socialLinks.length - 1 - index) * ORBIT_STAGGER_MS;

  /*
   * Pass calculated values to SocialOrbit.css.
   *
   * CSS is responsible for applying the actual translation,
   * responsive orbit radius and platform glass gradients.
   */

  return {
    "--orbit-x": orbitX,
    "--orbit-y": orbitY,

    "--orb-base": social.colors[0],
    "--orb-light": social.colors[1],

    "--orbit-delay": `${openingDelay}ms`,
    "--orbit-reverse": `${closingDelay}ms`,
  };
}


/**
 * Generates the Motion transition for a social button.
 *
 * Opening and closing use opposite stagger sequences.
 * Users requesting reduced motion receive an immediate
 * transition without spring movement.
 *
 * @param {number} index - Social button index.
 * @param {boolean} isOpen - Current menu visibility.
 * @param {boolean|null} reducedMotion - Motion preference.
 * @returns {Object} Motion transition configuration.
 */

function getOrbitTransition(index, isOpen, reducedMotion) {
  /*
   * Disable JavaScript-driven animation when the user
   * requests reduced motion through their operating system.
   */

  if (reducedMotion) {
    return {
      duration: 0,
    };
  }

  /*
   * Determine the button's position in the animation
   * sequence based on whether the menu is opening or closing.
   */

  const animationIndex = isOpen
    ? index
    : socialLinks.length - 1 - index;

  /*
   * Motion expects delay values in seconds.
   */

  return {
    ...orbitSpring,

    delay: animationIndex * ORBIT_STAGGER_SECONDS,
  };
}


/* ============================================================
   08. MAIN SOCIAL ORBIT COMPONENT
   ============================================================ */

/**
 * Interactive avatar-based social navigation component.
 *
 * Manages menu visibility, persistent activation,
 * pointer interactions, keyboard accessibility and
 * staggered social button animations.
 *
 * @returns {JSX.Element} Avatar and social orbit menu.
 */

export default function SocialOrbit() {


  /* ==========================================================
     08.1. COMPONENT STATE
     ========================================================== */

  /**
   * Controls whether the social orbit is expanded.
   *
   * false:
   *   Social buttons remain collapsed behind the avatar.
   *
   * true:
   *   Social buttons expand into their configured positions.
   */

  const [open, setOpen] = useState(false);


  /**
   * Controls whether the menu is explicitly pinned open.
   *
   * Hovering opens the menu temporarily.
   * Clicking the avatar pins the menu open.
   *
   * A pinned menu remains visible even when the pointer
   * leaves the orbit interaction region.
   */

  const [pinned, setPinned] = useState(false);


  /* ==========================================================
     08.2. DOM REFERENCES
     ========================================================== */

  /**
   * References the root social orbit container.
   *
   * Used to determine whether pointer events occur inside
   * or outside the component.
   */

  const root = useRef(null);


  /**
   * References the avatar trigger button.
   *
   * Allows keyboard focus to return to the avatar after
   * the menu is dismissed using the Escape key.
   */

  const trigger = useRef(null);


  /* ==========================================================
     08.3. ACCESSIBILITY PREFERENCES
     ========================================================== */

  /**
   * Reads the operating system's reduced-motion preference.
   *
   * Motion updates this value when the user's preference
   * changes, allowing the component to respond accordingly.
   */

  const reduced = useReducedMotion();


  /* ==========================================================
     08.4. MENU DISMISSAL EFFECT
     ========================================================== */

  /**
   * Registers global event listeners responsible for
   * dismissing the social orbit menu.
   *
   * Supported dismissal events:
   *
   * pointerdown:
   *   User clicks or taps outside the component.
   *
   * keydown:
   *   User presses the Escape key.
   *
   * hashchange:
   *   User navigates to another portfolio page.
   *
   * The effect depends on the open state because the
   * keyboard handler needs the current menu visibility.
   */

  useEffect(() => {
    /**
     * Reset both visibility and pinned state.
     *
     * Defined locally so the effect does not depend on
     * a function recreated during each component render.
     */

    function dismissMenu() {
      setOpen(false);
      setPinned(false);
    }


    /**
     * Close the menu when an interaction occurs outside
     * the social orbit container.
     */

    function handleOutsidePointerDown(event) {
      const isInside = root.current?.contains(event.target);

      if (!isInside) {
        dismissMenu();
      }
    }


    /**
     * Close the expanded menu when Escape is pressed.
     *
     * Return focus to the avatar to maintain a predictable
     * keyboard navigation experience.
     */

    function handleKeyDown(event) {
      if (event.key === "Escape" && open) {
        dismissMenu();

        trigger.current?.focus();
      }
    }


    /*
     * Register global event listeners.
     */

    document.addEventListener(
      "pointerdown",
      handleOutsidePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "hashchange",
      dismissMenu
    );


    /*
     * Remove listeners before the effect runs again or
     * when the component is removed from the DOM.
     *
     * Cleanup prevents duplicate event listeners and
     * unnecessary references to unmounted components.
     */

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsidePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "hashchange",
        dismissMenu
      );
    };
  }, [open]);


  /* ==========================================================
     08.5. MENU STATE HANDLERS
     ========================================================== */

  /**
   * Fully closes the social orbit menu.
   *
   * Resetting the pinned state ensures the next hover
   * interaction behaves as a temporary activation.
   */

  function closeMenu() {
    setOpen(false);
    setPinned(false);
  }


  /**
   * Opens the menu when a mouse enters the avatar.
   *
   * Touch and pen interactions are intentionally excluded
   * because those devices can activate the menu by clicking
   * or tapping the avatar instead.
   */

  function handleAvatarPointerEnter(event) {
    if (event.pointerType === "mouse") {
      setOpen(true);
    }
  }


  /**
   * Closes a temporarily opened menu when the mouse
   * leaves the entire social orbit interaction region.
   *
   * A pinned menu remains expanded until explicitly
   * dismissed.
   */

  function handleOrbitPointerLeave(event) {
    const isMouse = event.pointerType === "mouse";

    if (isMouse && !pinned) {
      setOpen(false);
    }
  }


  /**
   * Toggles persistent menu activation.
   *
   * If the menu is already pinned:
   *   Close the menu and reset its pinned state.
   *
   * Otherwise:
   *   Open the menu and pin it in place.
   *
   * This handler also provides activation for mobile
   * and keyboard users.
   */

  function handleAvatarClick() {
    if (pinned) {
      closeMenu();

      return;
    }

    setPinned(true);
    setOpen(true);
  }


  /**
   * Closes the menu when keyboard focus moves outside
   * the entire social orbit component.
   *
   * relatedTarget identifies the element receiving focus.
   *
   * Moving focus between the avatar and social buttons
   * must not close the menu.
   */

  function handleOrbitBlur(event) {
    const isFocusInside = event.currentTarget.contains(
      event.relatedTarget
    );

    if (!isFocusInside) {
      closeMenu();
    }
  }


  /**
   * Prevents navigation through unavailable social links
   * or buttons belonging to a collapsed menu.
   *
   * Unconfigured platforms remain visible for design
   * consistency but cannot navigate to an invalid URL.
   *
   * @param {Object} event - React click event.
   * @param {Object} social - Social platform configuration.
   */

  function handleSocialClick(event, social) {
    if (!social.href || !open) {
      event.preventDefault();
    }
  }


  /* ==========================================================
     08.6. COMPONENT RENDERING
     ========================================================== */

  return (
    <div
      ref={root}
      className={`social-orbit ${open ? "is-open" : ""}`}
      onPointerLeave={handleOrbitPointerLeave}
      onBlur={handleOrbitBlur}
    >

      {/* ====================================================
          INVISIBLE INTERACTION BRIDGE

          Extends the interactive region between the avatar
          and expanded social buttons.

          Prevents accidental menu dismissal while moving
          the pointer through the empty orbit area.

          CSS enables the bridge only while the menu is open.
          ==================================================== */}

      <div
        className="orbit-bridge"
        aria-hidden="true"
      />


      {/* ====================================================
          DECORATIVE ORBIT GUIDE

          Displays a subtle circular trajectory behind the
          social buttons.

          This element is purely decorative and is hidden
          from assistive technologies.
          ==================================================== */}

      <div
        className="orbit-arc"
        aria-hidden="true"
      />


      {/* ====================================================
          PERSONAL AVATAR

          Reuses the existing LiquidGlass component to
          preserve environment-adaptive navbar styling.

          The avatar acts as the trigger for the social menu.
          ==================================================== */}

      <LiquidGlass className="navbar-brand">
        <button
          ref={trigger}
          type="button"
          className="brand-link"
          aria-label="Social connections"
          aria-expanded={open}
          aria-controls="social-orbit-links"
          onPointerEnter={handleAvatarPointerEnter}
          onClick={handleAvatarClick}
        >
          {/*
           * The avatar image is decorative because the
           * surrounding button already has an accessible
           * label describing its purpose.
           */}

          <img
            src={avatar}
            alt=""
            className="brand-avatar"
          />
        </button>
      </LiquidGlass>

      {/* ====================================================
          SOCIAL DISCOVERY HINT

          Helps visitors understand that the personal avatar
          also acts as an interactive social navigation menu.

          The curved arrow points towards the avatar while
          the handwritten label provides a visual explanation.

          CSS handles visibility, environment colours,
          responsive positioning and floating animation.

          aria-hidden prevents decorative content from
          being announced by screen readers because the
          avatar already has an accessible label.
          ==================================================== */}

      <div
        className="orbit-hint"
        aria-hidden="true"
      >
        {/* Hand-drawn curved arrow pointing to the avatar. */}

        <svg
          className="orbit-hint-arrow"
          viewBox="0 0 64 48"
          fill="none"
        >
          {/* Main curved arrow stroke. */}

          <path
            d="M60 38C40 48 9 38 12 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Arrowhead pointing towards the avatar. */}

          <path
            d="M5 13L12 5L19 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Handwritten descriptive label. */}

        <span className="orbit-hint-label">
          Socials
        </span>
      </div>


      {/* ====================================================
          SOCIAL LINKS CONTAINER

          Contains all configured social platform buttons.

          aria-hidden prevents collapsed links from being
          exposed to assistive technologies.
          ==================================================== */}

      <div
        id="social-orbit-links"
        aria-hidden={!open}
        className="orbit-links"
      >
        {socialLinks.map((social, index) => {
          /*
           * Generate the CSS variables responsible for
           * positioning, colours and animation delays.
           */

          const orbitStyle = getOrbitStyle(social, index);


          /*
           * Generate the spring transition for this
           * individual social button.
           */

          const orbitTransition = getOrbitTransition(
            index,
            open,
            reduced
          );


          /*
           * Determine whether the platform has a valid
           * configured destination.
           */

          const isConfigured = Boolean(social.href);


          /*
           * Include configuration status in the accessible
           * label when a destination is unavailable.
           */

          const accessibleLabel = isConfigured
            ? social.label
            : `${social.label} — profile not configured`;


          return (
            <div
              key={social.id}
              className="orbit-position"
              style={orbitStyle}
            >

              {/* ============================================
                  MOTION WRAPPER

                  CSS controls the outer wrapper's position.

                  Motion controls the inner wrapper's scale
                  and opacity independently.

                  Keeping these transforms on separate
                  elements prevents animation conflicts.
                  ============================================ */}

              <motion.div
                className="orbit-motion"
                initial={false}
                animate={{
                  scale: open ? 1 : COLLAPSED_SCALE,
                  opacity: open ? 1 : 0,
                }}
                transition={orbitTransition}
              >

                {/* ==========================================
                    SOCIAL PLATFORM LINK

                    Opens configured profiles in a new tab.

                    noopener:
                      Prevents the opened page from accessing
                      the originating window through opener.

                    noreferrer:
                      Prevents referrer information from
                      being sent to the destination.

                    Collapsed and unconfigured links are
                    excluded from sequential keyboard focus.
                    ========================================== */}

                <a
                  className="social-ball"
                  href={social.href || undefined}
                  target={
                    social.id === "email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  aria-label={accessibleLabel}
                  aria-disabled={!isConfigured || undefined}
                  tabIndex={open && isConfigured ? 0 : -1}
                  onClick={(event) =>
                    handleSocialClick(event, social)
                  }
                >

                  {/* ========================================
                      BLOOM-BALL GLASS MATERIAL

                      The glass sphere is composed of multiple
                      nested visual layers.

                      Each layer has a specific responsibility
                      defined in SocialOrbit.css.
                      ======================================== */}

                  <span className="orb-shell">

                    {/* Rear coloured sphere. */}

                    <span className="orb-back">

                      {/* Front coloured sphere. */}

                      <span className="orb-front">

                        {/* Social platform brand mark. */}

                        <SocialIcon id={social.id} />

                      </span>
                    </span>


                    {/* Translucent surface reflection. */}

                    <span className="orb-glass" />


                    {/* Small specular light highlight. */}

                    <span className="orb-bloom" />

                  </span>


                  {/* ========================================
                      PLATFORM TOOLTIP

                      Displays the platform name on hover
                      or keyboard focus.

                      Unconfigured platforms additionally
                      display their configuration status.
                      ======================================== */}

                  <span className="orbit-tooltip">
                    {social.label}

                    {!isConfigured && " · Not configured"}
                  </span>

                </a>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


/* ============================================================
   END OF SOCIAL ORBIT COMPONENT
   ============================================================ */