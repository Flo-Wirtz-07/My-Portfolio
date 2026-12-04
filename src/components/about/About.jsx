/* ========================================
   BR.10 — ASCII SHIFT Navigation Controller
   Shared viewport, independent destinations.
======================================== */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Hero from "../hero/Hero";
import AsciiMirror, { captureTextParticles } from "../ascii/AsciiMirror";
import { useEnvironment } from "../../hooks/useEnvironment";
import "./About.css";

const COPY = {
  about: ["02 / ABOUT ME", "Bishal Ray.", "From Bhubaneswar to cloud engineering."],
  projects: ["03 / PROJECTS", "Selected work.", "Ideas, architecture and engineering."],
  playground: ["04 / PLAYGROUND", "Beyond the binary.", "Experiments in creative engineering."],
  contact: ["05 / CONTACT", "Let's connect.", "Open to conversations and opportunities."],
};
const PAGE_ORDER = ["home", "about", "projects", "playground", "contact"];
const HERO_TEXT = ".hero-content, .hero-environment, .hero-scroll-indicator, .hero-signature";
const smooth = t => t * t * (3 - 2 * t);

export default function About({ requestedPage = "home", pageConfig, onNavigate }) {
  const { environment } = useEnvironment();
  const reduced = useReducedMotion();
  const sceneRef = useRef(null);
  const textParticlesRef = useRef(null);
  const [active, setActive] = useState(requestedPage);
  const [flight, setFlight] = useState(null);
  const [ready, setReady] = useState(false);
  const progress = useMotionValue(0);
  const wheelState = useRef({ total: 0, last: 0, blockedUntil: 0 });

  /* Wheel navigation only at page boundaries. Preserve ordinary
     scrolling inside long pages and nested scrollable elements. */
  useEffect(() => {
    function handleWheel(event) {
      if (event.ctrlKey || event.defaultPrevented || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const now = performance.now();
      const state = wheelState.current;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (!delta) return;
      if (flight || requestedPage !== active || now < state.blockedUntil) {
        if (event.cancelable) event.preventDefault();
        state.total = 0;
        return;
      }
      const down = delta > 0;
      for (let el = event.target instanceof Element ? event.target : null; el && el !== document.body; el = el.parentElement) {
        const overflow = getComputedStyle(el).overflowY;
        if (/auto|scroll/.test(overflow) && el.scrollHeight > el.clientHeight + 2 &&
            (down ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2)) return;
      }
      const root = document.scrollingElement || document.documentElement;
      const atBoundary = down ? root.scrollTop + root.clientHeight >= root.scrollHeight - 3 : root.scrollTop <= 3;
      if (!atBoundary) { state.total = 0; return; }
      const next = PAGE_ORDER[PAGE_ORDER.indexOf(active) + (down ? 1 : -1)];
      if (!next) return;
      if (event.cancelable) event.preventDefault();
      if (now - state.last > 180 || Math.sign(state.total) !== Math.sign(delta)) state.total = 0;
      state.last = now;
      state.total += delta;
      if (Math.abs(state.total) < 65) return;
      state.total = 0;
      state.blockedUntil = now + (reduced ? 350 : 1800);
      onNavigate(next);
    }
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [active, requestedPage, flight, reduced, onNavigate]);
  const from = flight?.from ?? active;
  const to = flight?.to ?? active;
  const fromMirrored = pageConfig[from].mirrored;
  const toMirrored = pageConfig[to].mirrored;

  /* Keep the artwork and shading synchronized with the canvas. */
  const backgroundOpacity = useTransform(progress, [0, .23, .77, 1], [1, 0, 0, 1], { ease: smooth });
  const orientation = useTransform(progress, p => (p < .5 ? fromMirrored : toMirrored) ? -1 : 1);
  const outgoingOpacity = useTransform(progress, [0, .18, 1], [1, 0, 0], { ease: smooth });
  const incomingOpacity = useTransform(progress, [0, .82, 1], [0, 0, 1], { ease: smooth });

  /* Queue the latest destination while a transition is running.
     Reduced motion and an unavailable canvas use direct navigation. */
  useLayoutEffect(() => {
    if (flight || requestedPage === active) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (reduced || !ready) {
      setActive(requestedPage);
      return;
    }
    progress.set(0);
    setFlight({ from: active, to: requestedPage });
  }, [requestedPage, active, flight, ready, reduced, progress]);

  /* Both layouts are mounted before sampling. Incoming text is
     transparent, not display:none, so its geometry is measurable. */
  useLayoutEffect(() => {
    if (!flight) return;
    const scene = sceneRef.current;
    const selector = page => page === "home" ? HERO_TEXT : `[data-shift-page="${page}"]`;
    try {
      textParticlesRef.current = {
        outgoing: captureTextParticles(scene, selector(flight.from)),
        incoming: captureTextParticles(scene, selector(flight.to)),
      };
    } catch (error) {
      console.error("ASCII SHIFT: text capture failed", error);
      textParticlesRef.current = null;
    }
    const animation = animate(progress, 1, {
      duration: reduced ? 0 : 1.5,
      ease: "linear",
      onComplete: () => {
        wheelState.current.blockedUntil = performance.now() + 300;
        setActive(flight.to);
        setFlight(null);
        textParticlesRef.current = null;
      },
    });
    return () => animation.stop();
  }, [flight, progress, reduced]);

  /* Reset only after the final static layout has been committed. */
  useLayoutEffect(() => {
    if (!flight) progress.set(0);
  }, [flight, progress]);

  const opacityFor = page => flight
    ? page === from ? outgoingOpacity : page === to ? incomingOpacity : 0
    : page === active ? 1 : 0;
  const visiblePages = [...new Set([from, to])].filter(page => page !== "home");
  const heroVisible = from === "home" || to === "home";
  const artworkStyle = {
    opacity: flight && ready ? backgroundOpacity : 1,
    scaleX: flight ? orientation : pageConfig[active].mirrored ? -1 : 1,
  };

  return (
    <section aria-label="Portfolio page" style={{ position: "relative", minHeight: "100svh" }}>
      <div ref={sceneRef} style={{ position: "relative", isolation: "isolate", overflow: "hidden" }}>
        {/* Reuse the approved Hero artwork and environment crossfade. */}
        <Hero
          backgroundStyle={artworkStyle}
          overlayStyle={artworkStyle}
          foregroundStyle={{ opacity: opacityFor("home"), visibility: heroVisible ? "visible" : "hidden", pointerEvents: !flight && active === "home" ? "auto" : "none" }}
          onJourneyStart={() => onNavigate("about")}
        />
        {/* Temporary destination headings. Full page designs follow separately. */}
        {visiblePages.map(page => (
          <motion.div key={page} data-shift-page={page}
            inert={!!flight ? true : undefined}
            style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", left: pageConfig[page].mirrored ? "52%" : "8%", right: pageConfig[page].mirrored ? "5%" : "52%", zIndex: 3, opacity: opacityFor(page), pointerEvents: flight ? "none" : "auto" }}>
            <span className="genesis-eyebrow">{COPY[page][0]}</span>
            <h2 className="genesis-title">{COPY[page][1]}</h2>
            <p className="genesis-description">{COPY[page][2]}</p>
          </motion.div>
        ))}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}>
          <AsciiMirror environment={environment} scrollProgress={progress} onReady={setReady}
            strategy={pageConfig[to].strategy} fromMirrored={fromMirrored} toMirrored={toMirrored}
            textParticlesRef={textParticlesRef} />
        </div>
      </div>
    </section>
  );
}
