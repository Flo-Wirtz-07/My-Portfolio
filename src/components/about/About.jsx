/* ========================================
   BR.10 — ASCII Genesis Journey

   Controls the shared scroll timeline,
   background transformation and
   foreground storytelling.
======================================== */

import { useRef, useState } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import Hero from "../hero/Hero";
import AsciiMirror from "../ascii/AsciiMirror";

import { useEnvironment } from "../../hooks/useEnvironment";

import "./About.css";


function About() {

  /* ========================================
     Scene References and State
  ======================================== */

  const journeyRef = useRef(null);

  const { environment } = useEnvironment();

  const [particlesReady, setParticlesReady] =
    useState(false);

  const prefersReducedMotion = useReducedMotion();


  /* ========================================
     Shared Scroll Timeline

     0 = Original Hero
     1 = Completed About section
  ======================================== */

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });


  /* ========================================
     Background Transformation

     Dissolve the original image into ASCII
     particles and reconstruct it on the
     opposite side of the viewport.
  ======================================== */

  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.23, 0.77, 1],
    [1, 0, 0, 1],
    {
      ease: (value) =>
        value * value * (3 - 2 * value),
    }
  );


  /* Mirror the image while it is invisible. */

  const backgroundScaleX = useTransform(
    scrollYProgress,
    (progress) => progress < 0.5 ? 1 : -1
  );


  /* ========================================
     Background Overlay

     Reverse the shading to keep the final
     right-side profile readable.
  ======================================== */

  const overlayScaleX = useTransform(
    scrollYProgress,
    (progress) => progress < 0.5 ? 1 : -1
  );

  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.23, 0.77, 1],
    [1, 0, 0, 1]
  );


  /* ========================================
     Hero Content Visibility

     Temporary fade until the particle-to-
     text reconstruction is implemented.
  ======================================== */

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.16],
    [1, 1, 0]
  );


  /* ========================================
     Hero Interactivity

     Disable interactions when the Hero
     foreground is no longer visible.
  ======================================== */

  const heroPointerEvents = useTransform(
    scrollYProgress,
    (progress) =>
      progress < 0.08 ? "auto" : "none"
  );

  const heroVisibility = useTransform(
    scrollYProgress,
    (progress) =>
      progress < 0.16 ? "visible" : "hidden"
  );


  /* ========================================
     Temporary Journey Content

     This placeholder will eventually be
     replaced by our storytelling chapters.
  ======================================== */

  const journeyOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.24, 1],
    [0, 0, 1, 1]
  );

  const journeyPosition = useTransform(
    scrollYProgress,
    [0.16, 1],
    ["8%", "52%"]
  );

  const journeyVisibility = useTransform(
    scrollYProgress,
    (progress) =>
      progress > 0.16 ? "visible" : "hidden"
  );


  /* ========================================
     Development Timeline Indicator
  ======================================== */

  const progressLabel = useTransform(
    scrollYProgress,
    (progress) =>
      `${Math.round(progress * 100)}%`
  );


  /* ========================================
     Scroll Indicator Navigation

     Move into the journey without skipping
     directly to the final profile.
  ======================================== */

  function handleJourneyStart() {

    const journey = journeyRef.current;

    if (!journey) return;

    const journeyTop =
      journey.getBoundingClientRect().top +
      window.scrollY;

    const scene = journey.querySelector(
      ".genesis-scene"
    );

    if (!scene) return;

    const scrollDistance =
      journey.offsetHeight -
      scene.offsetHeight;

    window.scrollTo({
      top: journeyTop + scrollDistance * 0.24,
      behavior: prefersReducedMotion
        ? "instant"
        : "smooth",
    });

  }


  /* ========================================
     Reduced Motion Alternative

     Provide a conventional layout for
     visitors who prefer reduced motion.
  ======================================== */

  if (prefersReducedMotion) {

    return (

      <>

        <div id="home">
          <Hero />
        </div>

        <section
          id="about"
          className="genesis-static-about"
        >

          <span className="genesis-eyebrow">
            BR.10 — PERSONAL PROFILE
          </span>

          <h2 className="genesis-title">
            Bishal Ray.
          </h2>

          <p className="genesis-description">
            From Bhubaneswar to cloud engineering.
          </p>

        </section>

      </>

    );

  }


  /* ========================================
     Continuous Cinematic Scene
  ======================================== */

  return (

    <section
      id="home"
      ref={journeyRef}
      className="genesis-journey"
      aria-label="My personal journey"
    >

      {/* Sticky viewport shared by the Hero,
          ASCII engine and storytelling. */}

      <div className="genesis-scene">


        {/* ========================================
            Original Hero

            Foreground and background properties
            are controlled independently.
        ======================================== */}

        <Hero

          onJourneyStart={handleJourneyStart}

          foregroundStyle={{
            opacity: heroOpacity,
            visibility: heroVisibility,
            pointerEvents: heroPointerEvents,
          }}

          backgroundStyle={{
            opacity: particlesReady
              ? backgroundOpacity
              : 1,

            scaleX: particlesReady
              ? backgroundScaleX
              : 1,
          }}

          overlayStyle={{
            opacity: particlesReady
              ? overlayOpacity
              : 1,

            scaleX: particlesReady
              ? overlayScaleX
              : 1,
          }}

        />


        {/* ========================================
            ASCII Mirror Engine

            Converts the active environment
            into scroll-controlled particles.
        ======================================== */}

        <div
          className="genesis-particle-layer"
          aria-hidden="true"
        >

          <AsciiMirror
            key={environment.id}
            environment={environment}
            scrollProgress={scrollYProgress}
            onReady={setParticlesReady}
          />

        </div>


        {/* ========================================
            Temporary Storytelling Layer
        ======================================== */}

        <motion.div

          className="genesis-story"

          style={{
            opacity: journeyOpacity,
            left: journeyPosition,
            visibility: journeyVisibility,
          }}

        >

          <span className="genesis-eyebrow">
            BR.10 — THE JOURNEY
          </span>

          <h2 className="genesis-title">
            My story.
          </h2>

          <p className="genesis-description">
            From Bhubaneswar to cloud engineering.
          </p>

        </motion.div>


        {/* ========================================
            Temporary Scroll Debugger
        ======================================== */}

        <div
          className="genesis-debug"
          aria-hidden="true"
        >

          <div className="genesis-debug-heading">

            <span>GENESIS TIMELINE</span>

            <motion.span>
              {progressLabel}
            </motion.span>

          </div>

          <div className="genesis-debug-track">

            <motion.div
              className="genesis-debug-fill"
              style={{
                scaleX: scrollYProgress,
              }}
            />

          </div>

        </div>

      </div>


      {/* About navigation targets the final
          frame of the shared scroll timeline. */}

      <div
        id="about"
        className="genesis-about-anchor"
        aria-hidden="true"
      />

    </section>

  );

}

export default About;