import { useEffect, useState } from "react";

import {
  motion,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";

import {
  liquidSpring,
  liquidPress,
} from "../../utils/animations";

import { navigationLinks } from "../../data/navigation";

import EnvironmentSwitcher from
  "../environment/EnvironmentSwitcher";

import LiquidGlass from
  "../common/liquid-glass/LiquidGlass";

import GlassFilter from
  "../common/liquid-glass/GlassFilter";

import "./Navbar.css";

// Import the personal avatar as a local image asset.
import avatar from "../../assets/images/hero/avatar.png";

// ========================================
// Navbar
// ========================================

export default function Navbar() {
  const reduceMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState(
    () => window.location.hash.slice(1) || "home"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(
        window.location.hash.slice(1) || "home"
      );
    };

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, []);

  const spring = reduceMotion
  ? { duration: 0 }
  : liquidSpring;

  return (
    <>
      <GlassFilter />

      <header className="portfolio-header">

        {/* ==============================
            Left — Brand
        ============================== */}

{/* Personal avatar — also acts as the Home button */}
        <LiquidGlass className="navbar-brand">
        <a
            href="#home"
            className="brand-link"
            aria-label="Return to homepage"
        >
            <img
            src={avatar}
            alt="Bishal's chibi avatar"
            className="brand-avatar"
            />
        </a>
        </LiquidGlass>

        {/* ==============================
            Centre — Navigation
        ============================== */}

        <LiquidGlass className="navbar-dock">
          <LayoutGroup id="main-navigation">
            <nav
              className="navbar-links"
              aria-label="Main navigation"
            >
              {navigationLinks.map((link) => {
                const Icon = link.icon;

                const isActive =
                  activeSection === link.id;

                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    className={`navbar-link ${
                      isActive ? "is-active" : ""
                    }`}
                    aria-current={
                      isActive ? "page" : undefined
                    }
                    aria-label={link.label}

                  >
                    {isActive && (
                      <motion.span
                        layoutId="navigation-liquid"
                        className="liquid-selection"
                        transition={spring}
                        initial={false}
                        aria-hidden="true"
                      />
                    )}

                    <Icon
                      size={17}
                      strokeWidth={1.8}
                      className="navbar-link-icon"
                    />

                    <span className="navbar-link-label">
                      {link.label}
                    </span>
                  </motion.a>
                );
              })}
            </nav>
          </LayoutGroup>
        </LiquidGlass>

        {/* ==============================
            Right — Environment Controls
        ============================== */}

        <div className="navbar-controls">
          <EnvironmentSwitcher />
        </div>

      </header>
    </>
  );
}