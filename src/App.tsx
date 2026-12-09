
/* ============================================================
   MY PORTFOLIO
   Design System Playground
============================================================ */

import ThemeToggle from "./components/ui/ThemeToggle";

import "./App.css";


/* ============================================================
   Colour Palette
============================================================ */

const colors = [
  {
    name: "Background",
    variable: "--color-background",
  },
  {
    name: "Surface",
    variable: "--color-surface",
  },
  {
    name: "Border",
    variable: "--color-border",
  },
  {
    name: "Secondary",
    variable: "--color-text-secondary",
  },
  {
    name: "Primary",
    variable: "--color-primary",
  },
  {
    name: "Egoist",
    variable: "--color-accent",
  },
  {
    name: "Adventure",
    variable: "--color-highlight",
  },
];


/* ============================================================
   Application
============================================================ */

export default function App() {
  return (
    <main className="design-preview">
      <div className="content-container">

        {/* Header */}

        <header className="preview-header">
          <span className="preview-label mono">
            DESIGN SYSTEM / 001
          </span>

          <ThemeToggle />
        </header>


        {/* Introduction */}

        <section className="preview-intro">
          <img
            className="preview-avatar"
            src={`${import.meta.env.BASE_URL}assets/character/avatar.png`}
            alt="Bishal's chibi avatar"
            width={96}
            height={96}
          />

          <span className="preview-chapter mono">
            第01話 — THE BEGINNING
          </span>

          <h1>Bishal Ranjan Ray.</h1>

          <h2 className="preview-tagline">
            Different fields. Same hunger.
          </h2>

          <p>
            Cloud by profession. Code by curiosity.
            <br />
            Football by obsession.
          </p>
        </section>


        {/* Colour Palette */}

        <section className="preview-section">
          <span className="preview-label mono">
            01 / COLOUR PALETTE
          </span>

          <div className="preview-palette">
            {colors.map((color) => (
              <div
                className="preview-swatch"
                key={color.variable}
              >
                <div
                  className="preview-color"
                  style={{
                    backgroundColor:
                      `var(${color.variable})`,
                  }}
                />

                <span>{color.name}</span>
              </div>
            ))}
          </div>
        </section>


        {/* Typography */}

        <section className="preview-section">
          <span className="preview-label mono">
            02 / TYPOGRAPHY
          </span>

          <h1>Heading One</h1>
          <h2>Heading Two</h2>
          <h3>Heading Three</h3>

          <p>
            Good design is not about adding more.
            It is about making every detail count.
          </p>

          <code className="preview-code">
            const curiosity = Infinity;
          </code>
        </section>


        {/* Interactive Elements */}

        <section className="preview-section">
          <span className="preview-label mono">
            03 / INTERACTIVE ELEMENTS
          </span>

          <div className="preview-actions">
            <button
              type="button"
              className="preview-button primary"
            >
              Primary
            </button>

            <button
              type="button"
              className="preview-button secondary"
            >
              Secondary
            </button>

            <button
              type="button"
              className="preview-button accent"
            >
              Accent
            </button>
          </div>

          <div className="preview-achievement">
            <span className="mono">
              ✦ ACHIEVEMENT UNLOCKED
            </span>

            <h3>The Beginning</h3>

            <p>
              Every great journey starts somewhere.
            </p>
          </div>
        </section>


        {/* Footer */}

        <footer className="preview-footer mono">
          <span className="preview-status-dot" />

          Foundation online. Creativity pending.
        </footer>

      </div>
    </main>
  );
}
