import { useState, useEffect, useRef } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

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


/* ========================================
   Résumé Configuration
======================================== */

// BASE_URL also supports deployments under a subdirectory.
const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;

const RESUME_FILENAME = "Bishal-Ray-Resume.pdf";

// Minimum duration of the visual download animation.
const DOWNLOAD_DURATION = 3000;


/* ========================================
   Hero Component

   The ASCII Genesis controller can animate
   the foreground, background and overlay
   independently through Motion Values.
======================================== */

function Hero({
  foregroundStyle,
  backgroundStyle,
  overlayStyle,
  onJourneyStart,
} = {}) {

  const { environment, environmentId } = useEnvironment();

  const prefersReducedMotion = useReducedMotion();


  /* ========================================
     Automatic Greeting Rotation
  ======================================== */

  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {

    // Keep the greeting stationary for reduced motion.
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setGreetingIndex(
        (previousIndex) =>
          (previousIndex + 1) % greetings.length
      );
    }, 2500);

    // Prevent duplicate intervals after unmounting.
    return () => clearInterval(interval);

  }, [prefersReducedMotion]);


  /* ========================================
     Résumé Download State
  ======================================== */

  // Available states:
  // idle | downloading | complete | error

  const [resumeStatus, setResumeStatus] = useState("idle");

  // Prevent duplicate downloads from rapid clicks.
  const downloadLock = useRef(false);

  // Retain the retrieved PDF for the Open PDF action.
  const resumeObjectUrl = useRef(null);

  // Cancel an active request when Hero unmounts.
  const downloadController = useRef(null);

  useEffect(() => {

    return () => {

      downloadController.current?.abort();

      if (resumeObjectUrl.current) {
        URL.revokeObjectURL(resumeObjectUrl.current);
      }

    };

  }, []);


  /* ========================================
     Résumé Download Handler
  ======================================== */

  async function handleResumeClick() {

    // Ignore repeated clicks during an active download.
    if (downloadLock.current) return;

    // Once retrieved, open the PDF in a new browser tab.
    if (resumeStatus === "complete") {

      window.open(
        resumeObjectUrl.current || RESUME_URL,
        "_blank",
        "noopener,noreferrer"
      );

      return;

    }

    downloadLock.current = true;

    const controller = new AbortController();

    downloadController.current = controller;

    setResumeStatus("downloading");

    const startTime = performance.now();

    try {

      /* ----------------------------------------
         Retrieve the actual PDF
      ---------------------------------------- */

      const response = await fetch(RESUME_URL, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Unable to retrieve résumé.");
      }

      const pdf = await response.blob();

      // Validate the PDF signature.
      // This prevents an HTML fallback page from being
      // accidentally downloaded as a PDF.

      const signature = await pdf.slice(0, 5).text();

      if (signature !== "%PDF-") {
        throw new Error("The retrieved file is not a PDF.");
      }


      /* ----------------------------------------
         Complete the visual animation
      ---------------------------------------- */

      const elapsedTime = performance.now() - startTime;

      const remainingTime = prefersReducedMotion
        ? 0
        : Math.max(0, DOWNLOAD_DURATION - elapsedTime);

      if (remainingTime > 0) {

        await new Promise((resolve) => {
          setTimeout(resolve, remainingTime);
        });

      }

      // Do not continue if the component was unmounted.
      if (controller.signal.aborted) return;


      /* ----------------------------------------
         Create a browser-accessible PDF URL
      ---------------------------------------- */

      if (resumeObjectUrl.current) {
        URL.revokeObjectURL(resumeObjectUrl.current);
      }

      const objectUrl = URL.createObjectURL(
        new Blob([pdf], {
          type: "application/pdf",
        })
      );

      resumeObjectUrl.current = objectUrl;


      /* ----------------------------------------
         Trigger the browser download
      ---------------------------------------- */

      const downloadLink = document.createElement("a");

      downloadLink.href = objectUrl;
      downloadLink.download = RESUME_FILENAME;

      document.body.appendChild(downloadLink);

      downloadLink.click();

      downloadLink.remove();

      // The PDF is retrieved and the download initiated.
      setResumeStatus("complete");

    } catch (error) {

      // An aborted request is not a download failure.
      if (controller.signal.aborted) return;

      console.error("Résumé download failed:", error);

      setResumeStatus("error");

    } finally {

      downloadLock.current = false;

    }

  }


  /* ========================================
     Environment Information
  ======================================== */

  const environmentIndex = environments.findIndex(
    (item) => item.id === environmentId
  );

  const environmentNumber = String(
    environmentIndex + 1
  ).padStart(2, "0");


  /* ========================================
     Résumé Button Labels
  ======================================== */

  const resumeLabels = {
    idle: "Résumé",
    downloading: "Downloading",
    complete: "Open PDF",
    error: "Retry",
  };

  const resumeAnnouncements = {
    idle: "",
    downloading: "Retrieving résumé PDF.",
    complete: "PDF ready. Download initiated.",
    error: "Unable to retrieve résumé. Please retry.",
  };


  /* ========================================
     Hero Layout
  ======================================== */

  return (

    <section
      className="hero"
      aria-labelledby="hero-title"
    >

      {/* ========================================
          Environment Background Layers

          ASCII Genesis controls the opacity
          and horizontal orientation of this
          wrapper through backgroundStyle.

          Individual environment images retain
          their original positioning and
          crossfade behaviour.
      ======================================== */}

      <motion.div
        className="environment-backgrounds"
        style={backgroundStyle}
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

      </motion.div>


      {/* ========================================
          Environment Overlay

          The shading fades out during particle
          migration and returns in its mirrored
          orientation for the final About profile.

          Preserve the existing CSS class name.
      ======================================== */}

      <motion.div
        className="environment-overlay"
        style={overlayStyle}
        aria-hidden="true"
      />


      {/* ========================================
          Main Introduction

          Foreground visibility is controlled
          independently of the environment.
      ======================================== */}

      <motion.div
        className="hero-content"
        style={foregroundStyle}
      >

        {/* Introductory label. */}

        <div className="hero-eyebrow hero-reveal">

          <span className="hero-eyebrow-line" />

          <span>HUMAN. ENGINEER. EXPLORER</span>

        </div>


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

            <span className="hero-greeting-window">

              <AnimatePresence
                mode="wait"
                initial={false}
              >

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

          A little logic, a little chaos, and an endless
          curiosity for what's next.

        </p>


        {/* ========================================
            Primary Actions
        ======================================== */}

        <div className="hero-actions hero-reveal">


          {/* ----------------------------------------
              Explore My Work

              Existing implementation preserved.
          ---------------------------------------- */}

          <LiquidGlass
            className="hero-action-glass hero-action-glass-primary"
          >

            <button
              className="hero-button hero-button-primary"
              type="button"
              aria-disabled="true"
              title="Projects section coming soon"
            >

              Explore My Work

              <span
                className="hero-button-icon"
                aria-hidden="true"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >

                  <path d="M6 18 18 6M6 6h12v12" />

                </svg>

              </span>

            </button>

          </LiquidGlass>


          {/* ----------------------------------------
              Animated Résumé Button

              The slot reserves the button's original
              space while its glass surface contracts.
          ---------------------------------------- */}

          <div
            className="hero-resume-slot"
            data-status={resumeStatus}
          >

            {/* Invisible sizing element.
                Prevents layout movement during download. */}

            <span
              className="hero-button hero-resume-sizer"
              aria-hidden="true"
            >

              Résumé

              <span className="hero-button-icon" />

            </span>


            <LiquidGlass
              className="hero-action-glass hero-action-glass-secondary"
            >

              <button
                className="hero-button hero-button-secondary"
                type="button"
                onClick={handleResumeClick}
                aria-label={resumeLabels[resumeStatus]}
                aria-busy={resumeStatus === "downloading"}
                aria-disabled={resumeStatus === "downloading"}
                title={resumeLabels[resumeStatus]}
              >

                {/* Animated button label. */}

                <span className="hero-resume-label">

                  {resumeLabels[resumeStatus]}

                </span>


                {/* Orbiting download indicator. */}

                <span
                  className="hero-resume-orbit"
                  aria-hidden="true"
                />


                {/* Circular icon surface. */}

                <span
                  className="hero-button-icon"
                  aria-hidden="true"
                >

                  {/* Original downward arrow. */}

                  <svg
                    className="hero-resume-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >

                    <path d="M12 4v15m-6-6 6 6 6-6" />

                  </svg>


                  {/* Filling animation during retrieval. */}

                  <span className="hero-resume-fill" />


                  {/* Uiverse-inspired square indicator. */}

                  <span className="hero-resume-square" />


                  {/* Success checkmark. */}

                  <svg
                    className="hero-resume-check"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >

                    <path d="m5 12 4 4L19 6" />

                  </svg>


                  {/* Retry icon for failed requests. */}

                  <svg
                    className="hero-resume-retry"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >

                    <path d="M20 7v5h-5" />

                    <path d="M20 12a8 8 0 1 0-2.3 5.7" />

                  </svg>

                </span>

              </button>

            </LiquidGlass>

          </div>


          {/* Accessible download status announcement. */}

          <span
            className="hero-resume-announcement"
            role="status"
            aria-live="polite"
          >

            {resumeAnnouncements[resumeStatus]}

          </span>

        </div>

      </motion.div>


      {/* ========================================
          Environment Information
      ======================================== */}

      <motion.div
        className="hero-environment"
        aria-live="polite"
        style={foregroundStyle}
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

      </motion.div>


      {/* ========================================
          Scroll Indicator
      ======================================== */}

      <motion.button
        className="hero-scroll-indicator"
        type="button"
        aria-label="Scroll to my personal journey"
        style={foregroundStyle}
        onClick={() => {

          /* Use the continuous journey controller
             when the Hero is inside ASCII Genesis. */

          if (onJourneyStart) {

            onJourneyStart();

            return;

          }


          /* Conventional navigation fallback. */

          const aboutSection =
            document.getElementById("about");

          if (!aboutSection) return;

          aboutSection.scrollIntoView({

            behavior: prefersReducedMotion
              ? "instant"
              : "smooth",

            block: "start",

          });

        }}
      >

        {/* Minimal mouse outline. */}

        <span
          className="hero-scroll-mouse"
          aria-hidden="true"
        >

          <span className="hero-scroll-wheel" />

        </span>


        {/* Descriptive scroll label. */}

        <span className="hero-scroll-label">

          Scroll to explore

        </span>


        {/* Floating downward chevron. */}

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

      </motion.button>


      {/* ========================================
          Portfolio Signature
      ======================================== */}

      <motion.div
        className="hero-signature"
        style={foregroundStyle}
      >

        <span className="hero-signature-line" />

        <span>BR.10 — BEYOND THE BINARY</span>

      </motion.div>

    </section>

  );

}

export default Hero;