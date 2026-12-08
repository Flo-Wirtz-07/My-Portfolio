/* ============================================================
   BR.10 — Behind the Binary

   A compact personal introduction preceding the
   professional experience section.
============================================================ */

import { useId } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import avatar from "../../assets/images/hero/avatar.png";

import "./About.css";


/* ============================================================
   01. Personal Introduction
============================================================ */

export default function About() {
  const headingId = useId();

  /* ==========================================================
     02. Interactive Mascot

     Motion values track pointer movement without
     triggering React re-renders.
  ========================================================== */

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


  /* ==========================================================
     03. Pointer Tracking
  ========================================================== */

  function trackPointer(event) {
    if (reduced || event.pointerType === "touch") {
      return;
    }

    const bounds =
      event.currentTarget.getBoundingClientRect();

    x.set(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 24
    );

    y.set(
      -((event.clientY - bounds.top) / bounds.height - 0.5) * 24
    );
  }

  function resetPointer() {
    x.set(0);
    y.set(0);
  }


  /* ==========================================================
     04. Introduction Layout
  ========================================================== */

  return (
    <article
      className="binary-profile"
      aria-labelledby={headingId}
    >

      {/* 04.1 — Section Identity */}

      <header className="binary-header">
        <span>BR.10 — BEHIND THE BINARY</span>
      </header>


      {/* 04.2 — Personal Introduction */}

      <div className="binary-intro">

        <div>
          <h2 id={headingId}>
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


        {/* 04.3 — Football-inspired Mascot */}

        <div
          className="binary-mascot"
          onPointerMove={trackPointer}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >

          {/* Background jersey number */}

          <span
            className="binary-number"
            aria-hidden="true"
          >
            10
          </span>


          {/* Animated decorative orbit */}

          <div
            className="binary-orbit"
            aria-hidden="true"
          />


          {/* Interactive portrait */}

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

    </article>
  );
}