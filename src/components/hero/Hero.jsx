import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { useEnvironment } from "../../hooks/useEnvironment";
import { environments } from "../../data/environments";

import LiquidGlass from "../common/liquid-glass/LiquidGlass";
import "./Hero.css";




/* ========================================
   Multilingual Greetings
======================================== */

const greetings = [
  { text: "Hi", lang: "en" },
  { text: "Hola", lang: "es" },
  { text: "こんにちは", lang: "ja" },
  { text: "ନମସ୍କାର", lang: "or" },
  { text: "Bonjour", lang: "fr" },
  { text: "नमस्ते", lang: "hi" },
  { text: "Ciao", lang: "it" },
  { text: "Hallo", lang: "de" },
  { text: "Olá", lang: "pt" },
];

function Hero() {
  const { environment, environmentId } = useEnvironment();

  /* ========================================
   Automatic Greeting Rotation
======================================== */

    // Track the currently displayed greeting.
    const [greetingIndex, setGreetingIndex] = useState(0);

    // Respect the visitor's accessibility preferences.
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
    // Keep the greeting stationary for reduced motion.
    if (prefersReducedMotion) return;

    // Change the greeting every 2.5 seconds.
    const interval = setInterval(() => {
        setGreetingIndex((previousIndex) =>
        (previousIndex + 1) % greetings.length
        );
    }, 2500);

    // Clean up the timer when the component unmounts.
    return () => clearInterval(interval);
    }, [prefersReducedMotion]);

    // Determine the current environment's display number.
    const environmentIndex = environments.findIndex(
        (item) => item.id === environmentId
  );

  const environmentNumber = String(
    environmentIndex + 1
  ).padStart(2, "0");

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
    >
      {/* ========================================
          Environment background layers
      ======================================== */}

      <div
        className="environment-backgrounds"
        aria-hidden="true"
      >
        {environments.map((item) => (
          <div
            key={item.id}
            className={`environment-background ${
              environmentId === item.id
                ? "is-active"
                : ""
            }`}
            style={{
              backgroundImage: `url("${item.image}")`,
              backgroundPosition: item.position,
            }}
          />
        ))}
      </div>

      {/* Improve readability over the background. */}
      <div
        className="environment-overlay"
        aria-hidden="true"
      />

      {/* ========================================
          Main introduction
      ======================================== */}

      <div className="hero-content">

        {/* Small introductory label. */}
        <div className="hero-eyebrow hero-reveal">
          <span className="hero-eyebrow-line" />

          <span>
            HUMAN. ENGINEER. EXPLORER
          </span>
        </div>

        {/* Main heading. */}
        {/* Main heading with multilingual greeting. */}
        <h1
        className="hero-title hero-reveal"
        id="hero-title"
        aria-label="Hi, I'm Bishal Ray."
        >
        <span
            className="hero-greeting"
            aria-hidden="true"
        >
            {/* Animated greeting container. */}
            <span className="hero-greeting-window">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                key={greetingIndex}
                lang={greetings[greetingIndex].lang}
                className="hero-greeting-word"
                initial={{
                    opacity: 0,
                    y: "100%",
                }}
                animate={{
                    opacity: 1,
                    y: "0%",
                }}
                exit={{
                    opacity: 0,
                    y: "-100%",
                }}
                transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >
                {greetings[greetingIndex].text}
                </motion.span>
            </AnimatePresence>
            </span>

            <span>, I'm</span>
        </span>

        {/* Name remains stationary. */}
        <span
            className="hero-name"
            aria-hidden="true"
        >
            Bishal Ray.
        </span>
        </h1>

        {/* Professional identity. */}
        <p className="hero-role hero-reveal">
          Cloud is my craft
          <span className="hero-role-divider">·</span>
          Code is my canvas
          <span className="hero-role-divider">·</span>
          Football is my obsession
        </p>

        {/* Personal introduction. */}

        <p className="hero-description hero-reveal"> 
            A little logic, a little chaos, and an endless curiosity for what's next.
        </p>

        {/* Primary actions. */}
        <div className="hero-actions hero-reveal">

          {/* Shared glass surfaces; CSS coordinates the directional accent transfer. */}
          <LiquidGlass className="hero-action-glass hero-action-glass-primary">
          <button
            className="hero-button hero-button-primary"
            type="button"
            aria-disabled="true"
            title="Projects section coming soon"
          >
            Explore My Work

            <span className="hero-button-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 18 18 6M6 6h12v12" />
              </svg>
            </span>
          </button>
          </LiquidGlass>

          <LiquidGlass className="hero-action-glass hero-action-glass-secondary">
          <button
            className="hero-button hero-button-secondary"
            type="button"
            aria-disabled="true"
            title="Résumé coming soon"
          >
            Résumé

            <span className="hero-button-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v15m-6-6 6 6 6-6" />
              </svg>
            </span>
          </button>
          </LiquidGlass>

        </div>
      </div>

      {/* ========================================
          Environment information
      ======================================== */}

      <div
        className="hero-environment"
        aria-live="polite"
      >
        <div className="hero-environment-heading">

          <span className="hero-environment-number">
            {environmentNumber}
          </span>

          <span className="hero-environment-separator">
            /
          </span>

          <span className="hero-environment-name">
            {environment.name}
          </span>

        </div>

        <p className="hero-environment-title">
          {environment.title}
        </p>

        <p className="hero-environment-description">
          {environment.description}
        </p>
      </div>

      {/* Portfolio signature. */}
      <div className="hero-signature">
        <span className="hero-signature-line" />

        <span>BR.10 — BEYOND THE BINARY</span>
      </div>

    </section>
  );
}

export default Hero;