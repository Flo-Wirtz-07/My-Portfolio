/* ============================================================
   BR.10 — Chapter Navigation Configuration

   Each chapter owns a consistent animation strategy.
   Individual scenes control background visibility
   and horizontal orientation.
============================================================ */

import {
  House,
  UserRound,
  Layers3,
} from "lucide-react";

/* ============================================================
   01. PUBLIC NAVBAR LINKS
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
   02. CHAPTER ANIMATION STRATEGIES

   Centralising these strategies ensures that every
   scene within a chapter shares its visual identity.
============================================================ */

export const chapterStrategies = {
  home: "collapse",
  about: "mirror",
  projects: "assembly",
};

/* ============================================================
   03. SCENE CONFIGURATION

   mirrored:
   false — Text left, artwork right.
   true  — Text right, artwork left.

   background:
   cinematic — Original environment artwork.
   grain     — Persistent ASCII particles.
============================================================ */

export const pageConfig = {
  /* HOME */

  home: {
    chapter: "home",
    label: "Introduction",
    background: "cinematic",
    mirrored: false,
    strategy: chapterStrategies.home,
  },

  /* CHAPTER 01 — ABOUT */

  about: {
    chapter: "about",
    label: "Chapter Introduction",
    background: "grain",
    mirrored: true,
    strategy: chapterStrategies.about,
  },

  origin: {
    chapter: "about",
    label: "The Origin",
    background: "grain",
    mirrored: false,
    strategy: chapterStrategies.about,
  },

  experience: {
    chapter: "about",
    label: "The Craft",
    background: "grain",
    mirrored: true,
    strategy: chapterStrategies.about,
  },

  beyond: {
    chapter: "about",
    label: "Beyond the Code",
    background: "grain",
    mirrored: false,
    strategy: chapterStrategies.about,
  },

  profile: {
    chapter: "about",
    label: "Personal Profile",
    background: "cinematic",
    mirrored: true,
    strategy: chapterStrategies.about,
  },

  /* CHAPTER 02 — PROJECTS

     Temporary scenes until we design the
     final film-reel project exhibition.
  */

  projects: {
    chapter: "projects",
    label: "Selected Work",
    background: "cinematic",
    mirrored: false,
    strategy: chapterStrategies.projects,
  },

  exhibition: {
    chapter: "projects",
    label: "Project Exhibition",
    background: "grain",
    mirrored: true,
    strategy: chapterStrategies.projects,
  },

  github: {
    chapter: "projects",
    label: "GitHub Activity",
    background: "grain",
    mirrored: false,
    strategy: chapterStrategies.projects,
  },
};

/* ============================================================
   04. FULLSCREEN NAVIGATION SEQUENCE
============================================================ */

export const pageOrder = Object.keys(pageConfig);

/* ============================================================
   05. RESOLVE CURRENT PAGE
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
   06. RESOLVE PARENT CHAPTER
============================================================ */

export function getCurrentChapter(page) {
  return pageConfig[page]?.chapter ?? "home";
}