/* BR.10 — Persistent navigation. The positioning wrapper is separate
   from the glass material so mobile fixed positioning cannot be overridden. */
import {
  motion,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";

import { liquidSpring } from "../../utils/animations";

import { navigationLinks } from "../../data/navigation";

import EnvironmentSwitcher from "../environment/EnvironmentSwitcher";

import LiquidGlass from "../common/liquid-glass/LiquidGlass";

import GlassFilter from "../common/liquid-glass/GlassFilter";

import "./Navbar.css";

// SocialOrbit owns the avatar and its expandable social links.
import SocialOrbit from "./SocialOrbit";

// ========================================
// Navbar
// ========================================

export default function Navbar({ activeSection = "home" }) {
  const reduceMotion = useReducedMotion();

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

        <SocialOrbit />

        {/* ==============================
            Centre — Navigation
        ============================== */}

        <div className="navbar-dock-position">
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
        </div>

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
