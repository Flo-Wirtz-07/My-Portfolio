
/* ============================================================
   MY PORTFOLIO
   Midnight × Daybreak

   A miniature celestial environment that transitions
   between a peaceful night and a warm morning.
============================================================ */

import { useThemeStore } from "../../stores/themeStore";

import { celestialTransition } from "../../features/environment/celestialTransition";

import styles from "./ThemeToggle.module.css";


/* ============================================================
   Theme Toggle Component
============================================================ */

export default function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);

  const toggleTheme = useThemeStore(
    (state) => state.toggleTheme
  );

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.toggle}
      data-theme={theme}
      onClick={(event) => { void celestialTransition(event.currentTarget, toggleTheme); }}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={
        isDark
          ? "Switch to Daybreak"
          : "Switch to Midnight"
      }
    >
      <span
        className={styles.environment}
        aria-hidden="true"
      >
        {/* Celestial sky */}

        <span className={styles.daySky} />
        <span className={styles.nightSky} />


        {/* Midnight stars */}

        <span className={styles.stars}>
          <span className={styles.star} />
          <span className={styles.star} />
          <span className={styles.star} />
          <span className={styles.star} />
          <span className={styles.star} />
        </span>


        {/* Atmospheric glow */}

        <span className={styles.halo} />


        {/* Celestial body */}

        <span className={styles.planetPosition}>
          <span className={styles.planet}>

            {/* Moon surface */}

            <span className={styles.moon}>
              <span className={styles.crater} />
              <span className={styles.crater} />
              <span className={styles.crater} />
            </span>


            {/* Sun surface */}

            <span className={styles.sun} />

          </span>
        </span>


        {/* Daybreak clouds */}

        <span className={styles.clouds}>
          <span className={styles.backCloud} />
          <span className={styles.frontCloud} />
        </span>


        {/* Subtle inner depth */}

        <span className={styles.innerShadow} />

      </span>
    </button>
  );
}
