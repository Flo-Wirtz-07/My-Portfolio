/* ============================================================
   BR.10 — Unified Portfolio Navigation

   Responsibilities:
   1. Define the Navbar links.
   2. Assign animation strategies to chapters.
   3. Configure section backgrounds and orientations.
   4. Maintain the cinematic navigation sequence.
   5. Synchronise navigation with the browser URL.
============================================================ */

import {
  House,
  UserRound,
  Layers3,
} from "lucide-react";

/* ============================================================
   01. NAVBAR LINKS

   Preserve the existing three-link Liquid Glass Navbar.

   Bookshelf and GitHub remain accessible through
   cinematic navigation without overcrowding the Navbar.
============================================================ */

export const navigationLinks = [
  {
    id: "home",
    label: "Home",
    href: "#home",
    icon: House,
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    icon: UserRound,
  },
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    icon: Layers3,
  },
];

/* ============================================================
   02. CHAPTER CONFIGURATION

   Each chapter owns its animation strategy.

   The cinematic controller automatically resolves
   the animation belonging to the destination chapter.

   Bookshelf and GitHub temporarily reuse existing
   strategies until their custom animations are ready.
============================================================ */

export const chapterConfig = {
  home: {
    animation: "collapse",
  },

  about: {
    animation: "mirror",
  },

  projects: {
    animation: "assembly",
  },

  bookshelf: {
    animation: "mirror",
  },

  github: {
    animation: "assembly",
  },
};

/* ============================================================
   03. SECTION CONFIGURATION

   chapter:
   Determines the parent chapter and animation strategy.

   background:
   "cinematic" — Full environment artwork.
   "grain"     — Persistent ASCII background.

   mirrored:
   false — Text on the left, artwork on the right.
   true  — Text on the right, artwork on the left.

   Alternating orientations create visual continuity
   between consecutive cinematic sections.
============================================================ */

export const pageConfig = {
  /* ----------------------------------------------------------
     SECTION 01 — HOME
  ---------------------------------------------------------- */

  home: {
    chapter: "home",
    label: "Home",
    background: "cinematic",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     SECTION 02 — ABOUT ME
  ---------------------------------------------------------- */

  about: {
    chapter: "about",
    label: "About",
    background: "cinematic",
    mirrored: true,
  },

  /* ----------------------------------------------------------
     SECTION 03 — PROJECT SHOWCASE
  ---------------------------------------------------------- */

  projects: {
    chapter: "projects",
    label: "Projects",
    background: "cinematic",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     SECTION 04 — BOOKSHELF
  ---------------------------------------------------------- */

  bookshelf: {
    chapter: "bookshelf",
    label: "Bookshelf",
    background: "cinematic",
    mirrored: true,
  },

  /* ----------------------------------------------------------
     SECTION 05 — GITHUB CONTRIBUTIONS
  ---------------------------------------------------------- */

  github: {
    chapter: "github",
    label: "GitHub",
    background: "cinematic",
    mirrored: false,
  },
};

/* ============================================================
   04. SECTION NAVIGATION ORDER

   Object.keys() extracts the section IDs in their
   declaration order.

   This avoids maintaining a separate navigation array
   whenever sections are added or removed.

   Current sequence:

   Home
     ↓
   About
     ↓
   Projects
     ↓
   Bookshelf
     ↓
   GitHub
============================================================ */

export const pageOrder = Object.keys(pageConfig);

/* ============================================================
   05. RESOLVE CURRENT PAGE

   Read the URL hash and validate it against the
   registered portfolio sections.

   Legacy aliases preserve compatibility with URLs
   belonging to our previous nine-scene architecture.

   Invalid or missing hashes fall back to Home.
============================================================ */

export function getCurrentPage() {
  const hash = window.location.hash
    .replace(/^#\/?/, "")
    .toLowerCase();

  /* Redirect retired scenes to their relevant sections. */

  const aliases = {
    origin: "about",
    experience: "about",
    beyond: "about",
    profile: "about",
    exhibition: "projects",
  };

  const page = aliases[hash] ?? hash;

  return pageOrder.includes(page)
    ? page
    : "home";
}

/* ============================================================
   06. RESOLVE PARENT CHAPTER

   Return the chapter associated with a section.

   Keeping this function allows us to preserve our
   existing Navbar and cinematic controller interfaces.

   Unknown sections fall back to the Home chapter.
============================================================ */

export function getCurrentChapter(page) {
  return pageConfig[page]?.chapter ?? "home";
}

/* ============================================================
   07. RESOLVE CHAPTER ANIMATION

   Resolve the animation strategy from the destination
   section's parent chapter.

   Examples:

   Home      → Collapse
   About     → Mirror
   Projects  → Assembly
   Bookshelf → Mirror
   GitHub    → Assembly

   The animation engine remains independent of the
   actual portfolio content.
============================================================ */

export function getChapterAnimation(page) {
  const chapter = getCurrentChapter(page);

  return chapterConfig[chapter]?.animation
    ?? chapterConfig.home.animation;
}

/* ============================================================
   END OF NAVIGATION CONFIGURATION
============================================================ */