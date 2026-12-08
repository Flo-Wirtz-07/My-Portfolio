/* ============================================================
   BR.10 — Application Entry Component

   Continuous cinematic portfolio with
   scroll-aware navigation.
============================================================ */

import { useEffect, useState } from "react";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Experience from "./components/experience/Experience";
import TechStack from "./components/techstack/TechStack";

import { getCurrentPage } from "./data/navigation";

import "./App.css";


/* ============================================================
   01. Application Component
============================================================ */

export default function App() {
  const [activeSection, setActiveSection] = useState(() => {
    const page = getCurrentPage();

    return page === "experience" ? "about" : page;
  });


  /* ==========================================================
     02. Scroll-aware Navigation

     Select the section that has crossed the activation
     point beneath the persistent navbar.
  ========================================================== */

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("[data-portfolio-section]")
    );

    let frameId = null;

    function updateActiveSection() {
      const activationPoint = Math.min(
        window.innerHeight * 0.35,
        180
      );

      let currentSection = "home";

      for (const section of sections) {
        const bounds = section.getBoundingClientRect();

        if (bounds.top <= activationPoint) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);

      frameId = null;
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        updateActiveSection
      );
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);


  /* ==========================================================
     03. Initial URL Navigation

     Preserve support for existing direct section links,
     including the previous Experience URL.
  ========================================================== */

  useEffect(() => {
    if (!window.location.hash) return;

    const section = document.getElementById(
      getCurrentPage()
    );

    const frameId = window.requestAnimationFrame(() => {
      section?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);


  /* ==========================================================
     04. Continuous Portfolio Layout
  ========================================================== */

  return (
    <>
      <Navbar activeSection={activeSection} />

      <main className="app">

        {/* 01 — Cinematic Introduction */}

        <div
          id="home"
          className="portfolio-home"
          data-portfolio-section
        >
          <Hero />
        </div>


        {/* 02 — Technology Expertise */}

        <div className="portfolio-expertise">
          <TechStack />
        </div>


        {/* Shared Compact Content Container */}

        <div className="portfolio-content">

          {/* 03 — Behind the Binary */}

          <section
            id="about"
            className="portfolio-section portfolio-profile"
            data-portfolio-section
            aria-label="About me and professional experience"
          >

            <About />

            <div
              id="experience"
              className="portfolio-career"
            >
              <Experience />
            </div>

          </section>


          {/* 04 — Selected Projects */}

          <section
            id="projects"
            className="portfolio-section"
            data-portfolio-section
            aria-labelledby="projects-title"
          >
            <div className="portfolio-placeholder">

              <span className="portfolio-eyebrow">
                BR.10 — SELECTED WORK
              </span>

              <h2 id="projects-title">
                Selected <em>work.</em>
              </h2>

              <p>
                Ideas, architecture and engineering.
              </p>

            </div>
          </section>

        </div>

      </main>
    </>
  );
}