/* ============================================================
   BR.10 — Chapter Navigation Configuration
   ============================================================

   Chapters represent the three public navbar destinations.

   Pages represent individual fullscreen screens within
   those chapters.

   Separating these concepts allows us to introduce additional
   screens without overcrowding the navigation bar.
============================================================ */

import { House, UserRound, Layers3 } from "lucide-react";

/* ============================================================
   01. Public Navbar Links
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
   02. Individual Page Configuration

   chapter:
     Determines which navbar button remains highlighted.

   background:
     "cinematic" displays the original environment image.
     "grain" displays persistent ASCII particles.

   mirrored:
     Controls the horizontal orientation of the artwork.

   strategy:
     Determines the particle movement during navigation.
============================================================ */

export const pageConfig = {
  home: {
    chapter: "home",
    label: "Introduction",
    background: "cinematic",
    mirrored: false,
    strategy: "collapse",
  },

  about: {
    chapter: "about",
    label: "Personal Profile",
    background: "cinematic",
    mirrored: true,
    strategy: "mirror",
  },

  experience: {
    chapter: "about",
    label: "Professional Experience",
    background: "grain",
    mirrored: true,
    strategy: "mirror",
  },

  beyond: {
    chapter: "about",
    label: "Beyond Work",
    background: "grain",
    mirrored: true,
    strategy: "mirror",
  },

  projects: {
    chapter: "projects",
    label: "Selected Work",
    background: "cinematic",
    mirrored: false,
    strategy: "assembly",
  },

  exhibition: {
    chapter: "projects",
    label: "Project Exhibition",
    background: "grain",
    mirrored: false,
    strategy: "assembly",
  },

  github: {
    chapter: "projects",
    label: "GitHub Activity",
    background: "grain",
    mirrored: false,
    strategy: "mirror",
  },
};

/* ============================================================
   03. Fullscreen Navigation Sequence

   Object.keys returns the page identifiers in their
   configured insertion order.

   Adding a page to the configuration automatically makes
   it available to the navigation controller.
============================================================ */

export const pageOrder = Object.keys(pageConfig);

/* ============================================================
   04. Resolve Current Page

   Read the URL hash so direct links and browser history
   work with every individual screen.
============================================================ */

export function getCurrentPage() {
  const hash = window.location.hash
    .replace(/^#\/?/, "")
    .toLowerCase();

  return pageOrder.includes(hash)
    ? hash
    : "home";
}

/* ============================================================
   05. Resolve Parent Chapter

   Example:
   experience → about
   exhibition → projects
============================================================ */

export function getCurrentChapter(page) {
  return pageConfig[page]?.chapter ?? "home";
}