/* ============================================================
   BR.10 — My Expertise

   Compact technology marquee embedded inside the Hero.
============================================================ */

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { technologies } from "../../data/technologies";

import "./TechStack.css";

/* ============================================================
   01. Individual Technology

   Renders the technology icon and its corresponding name.
============================================================ */

function TechnologyItem({ technology }) {
  const Icon = technology.icon;

  return (
    <li
      className="tech-stack-item"
      style={{
        "--technology-color": technology.color,
      }}
    >
      <Icon
        className="tech-stack-icon"
        aria-hidden="true"
      />

      <span className="tech-stack-name">
        {technology.name}
      </span>
    </li>
  );
}

/* ============================================================
   02. Technology Group

   Two identical groups create a seamless marquee animation.
   The duplicate is hidden from assistive technologies.
============================================================ */

function TechnologyGroup({ duplicate = false }) {
  return (
    <ul
      className={`tech-stack-group ${
        duplicate ? "is-duplicate" : ""
      }`}
      aria-hidden={duplicate || undefined}
    >
      {technologies.map((technology) => (
        <TechnologyItem
          key={technology.id}
          technology={technology}
        />
      ))}
    </ul>
  );
}

/* ============================================================
   03. Main Expertise Component

   Controls the marquee layout and playback state.
============================================================ */

export default function TechStack() {
  const [paused, setPaused] = useState(false);

  const PlaybackIcon = paused ? Play : Pause;

  return (
    <section
      className={`tech-stack ${
        paused ? "is-paused" : ""
      }`}
      aria-labelledby="tech-stack-title"
    >
      {/* Heading and playback control. */}

      <div className="tech-stack-header">
        <h2
          id="tech-stack-title"
          className="tech-stack-title"
        >
          <span
            className="tech-stack-line"
            aria-hidden="true"
          />

          My Expertise
        </h2>

        <button
          type="button"
          className="tech-stack-control"
          aria-label={
            paused
              ? "Resume technology animation"
              : "Pause technology animation"
          }
          onClick={() => setPaused((value) => !value)}
        >
          <PlaybackIcon
            size={13}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Seamlessly moving technology groups. */}

      <div className="tech-stack-viewport">
        <div className="tech-stack-track">
          <TechnologyGroup />
          <TechnologyGroup duplicate />
        </div>
      </div>
    </section>
  );
}