/* ============================================================
   BR.10 — Behind the Binary

   Responsibilities:
   - Personal introduction
   - Interactive football-inspired mascot
   - Current professional identity
   - Interactive profile modules
   - Professional interests and engineering focus
============================================================ */


/* ============================================================
   01. Imports
============================================================ */

import { useId, useState } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import {
  Cloud,
  Code2,
  Fingerprint,
  ArrowUpRight,
} from "lucide-react";

import avatar from "../../assets/images/hero/avatar.png";

import "./About.css";


/* ============================================================
   02. Profile Modules

   Keep profile content separate from interaction logic.

   Each module represents a different aspect of the
   personal and professional identity.
============================================================ */

const modules = [
  /* ----------------------------------------------------------
     02.1 — The Profession

     Current professional identity and engineering focus.
  ---------------------------------------------------------- */

  {
    title: "The profession",
    subtitle: "Cloud platform engineering",
    icon: Cloud,

    headline: "Engineering the cloud.",

    description:
      "Engineering reliable cloud platforms with Microsoft Azure, with a focus on infrastructure, automation, and platform resilience.",
  },

  /* ----------------------------------------------------------
     02.2 — The Craft

     Technical exploration across software engineering,
     cloud, artificial intelligence and system design.
  ---------------------------------------------------------- */

  {
    title: "The craft",
    subtitle: "Software, systems & AI",
    icon: Code2,

    headline: "Always in beta.",

    description:
      "Exploring the intersection of software, cloud, and AI. Building smarter, thinking in systems, and constantly expanding my engineering playbook.",
  },

  /* ----------------------------------------------------------
     02.3 — The Person

     Personal interests and identity beyond engineering.
  ---------------------------------------------------------- */

  {
    title: "The person",
    subtitle: "Beyond the screen",
    icon: Fingerprint,

    headline: "A student of the game.",

    description:
      "Football is my favourite reminder that creativity, teamwork and continuous improvement matter just as much as individual talent.",
  },
];


/* ============================================================
   03. About — Main Component
============================================================ */

export default function About() {
  /* ----------------------------------------------------------
     03.1 — Profile Module State

     The first module is selected by default.

     The active index determines which module's information
     appears in the profile detail panel.
  ---------------------------------------------------------- */

  const [active, setActive] = useState(0);

  const panelId = useId();
  const selected = modules[active];


  /* ----------------------------------------------------------
     03.2 — Mascot Animation

     Motion values track pointer movement without triggering
     React re-renders on every pointer update.

     Springs soften the rotation for natural movement.
  ---------------------------------------------------------- */

  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateY = useSpring(x, {
    stiffness: 130,
    damping: 22,
  });

  const rotateX = useSpring(y, {
    stiffness: 130,
    damping: 22,
  });


  /* ----------------------------------------------------------
     03.3 — Pointer Tracking

     Calculate pointer position relative to the mascot.

     Disable pointer-driven animation on touch devices
     and when reduced motion is preferred.
  ---------------------------------------------------------- */

  function trackPointer(event) {
    if (reduced || event.pointerType === "touch") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();

    x.set(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 24
    );

    y.set(
      -((event.clientY - bounds.top) / bounds.height - 0.5) * 24
    );
  }

  /* Return the mascot to its original orientation. */

  function resetPointer() {
    x.set(0);
    y.set(0);
  }


  /* ==========================================================
     04. About Section Layout
  ========================================================== */

  return (
    <article
      className="binary-profile"
      aria-labelledby={`${panelId}-heading`}
    >
      {/* ----------------------------------------------------
         04.1 — Section Identification
      ---------------------------------------------------- */}

      <header className="binary-header">
        <span>BR.10 — BEHIND THE BINARY</span>
        <span>02 / 06</span>
      </header>


      {/* ====================================================
         05. Personal Introduction

         Introduce the personality behind the portfolio
         without repeating the employment details below.
      ==================================================== */}

      <div className="binary-intro">
        <div>
          <h2 id={`${panelId}-heading`}>
            Different pitch.
            <br />
            <em>Same passion.</em>
          </h2>

          <p>
            The cloud is my current pitch, not the entire game.
            Exploring software engineering, decoding complex
            systems, and constantly expanding my technical
            playbook.
          </p>
        </div>


        {/* --------------------------------------------------
           05.1 — Football-inspired Mascot

           Preserve the number 10, portrait and existing
           interactive rotation behaviour.
        -------------------------------------------------- */}

        <div
          className="binary-mascot"
          onPointerMove={trackPointer}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >
          {/* Football-inspired background number. */}

          <span
            className="binary-number"
            aria-hidden="true"
          >
            10
          </span>

          {/* Decorative orbit behind the portrait. */}

          <div
            className="binary-orbit"
            aria-hidden="true"
          />

          {/* Interactive personal portrait. */}

          <motion.img
            src={avatar}
            alt="Bishal Ray illustrated in a Bengaluru FC jersey"
            style={{
              rotateX: reduced ? 0 : rotateX,
              rotateY: reduced ? 0 : rotateY,
            }}
          />

          <span className="binary-mascot-label">
            PLAYER 10 / BR
          </span>
        </div>
      </div>


      {/* ====================================================
         06. Current Professional Identity

         Keep employment information permanently visible
         without requiring interaction with a profile module.
      ==================================================== */}

      <div className="binary-career-summary">
        {/* Current employer and designation. */}

        <div>
          <span>CURRENTLY AT</span>

          <strong>Fidelity International</strong>

          <p>Cloud Platform Engineer · L2</p>
        </div>

        {/* Employment status and career navigation. */}

        <div className="binary-current-actions">
          <span className="binary-working">
            <i aria-hidden="true" />

            Working
          </span>

          <a href="#experience">
            Career journey

            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>


      {/* ====================================================
         07. Interactive Profile Modules

         Native buttons provide keyboard accessibility.

         The selected module determines the content
         displayed in the detail panel below.
      ==================================================== */}

      <div
        className="binary-modules"
        role="group"
        aria-label="Explore my profile"
      >
        {modules.map(({ title, subtitle, icon: Icon }, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={active === index}
            aria-controls={panelId}
            onClick={() => setActive(index)}
          >
            {/* Module icon, index and navigation indicator. */}

            <span className="binary-module-top">
              <Icon
                size={22}
                aria-hidden="true"
              />

              <span>0{index + 1}</span>

              <ArrowUpRight
                size={17}
                aria-hidden="true"
              />
            </span>

            {/* Module title and supporting description. */}

            <strong>{title}</strong>

            <span>{subtitle}</span>
          </button>
        ))}
      </div>


      {/* ====================================================
         08. Profile Detail Panel

         Animate the selected module into view while
         preserving the overall About section layout.

         The active module controls both the description
         and the corresponding technical highlights.
      ==================================================== */}

      <section
        id={panelId}
        className="binary-detail"
        aria-label={selected.title}
      >
        <motion.div
          key={active}
          className="binary-detail-grid"
          initial={
            reduced
              ? false
              : {
                  opacity: 0,
                  y: 7,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduced ? 0 : 0.25,
          }}
        >
          {/* Selected module headline and description. */}

          <div>
            <h3>{selected.headline}</h3>

            <p>{selected.description}</p>
          </div>


          {/* ================================================
             08.1 — The Profession

             Highlight current cloud platform engineering
             focus areas and professional identity.
          ================================================ */}

          {active === 0 && (
            <div className="binary-interests">
              {[
                "Azure platform engineering",
                "Infrastructure engineering",
                "Cloud automation",
                "Platform reliability",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}


          {/* ================================================
             08.2 — The Craft

             Four pillars of ongoing technical exploration:

             - Cloud and DevOps
             - Software Engineering
             - Artificial Intelligence
             - System Design
          ================================================ */}

          {active === 1 && (
            <div className="binary-interests">
              {[
                "Cloud & DevOps",
                "Software Engineering",
                "AI & Intelligent Systems",
                "System Design",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}


          {/* ================================================
             08.3 — The Person

             Personal identity, interests and roots
             beyond the professional environment.
          ================================================ */}

          {active === 2 && (
            <div className="binary-person">
              <strong>Football. Code. Curiosity.</strong>

              <span>Bhubaneswar → Gurgaon</span>
            </div>
          )}
        </motion.div>
      </section>


      {/* ====================================================
         09. BR.10 Footer Signature

         Maintain consistent branding across the
         cinematic portfolio experience.
      ==================================================== */}

      <footer className="binary-footer">
        THE GAME NEVER STOPS.

        <span>BR.10 / BEYOND THE BINARY</span>
      </footer>
    </article>
  );
}


/* ============================================================
   END — BEHIND THE BINARY
============================================================ */