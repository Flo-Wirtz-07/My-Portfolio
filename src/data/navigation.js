/* ============================================================
   BR.10 — Chapter Navigation Configuration

   Chapters own their animation strategies.
   Scenes inherit the animation from their parent chapter
   and independently control their visual layout.
============================================================ */

import {
  House,
  UserRound,
  Layers3,
} from "lucide-react";

/* ============================================================
   01. NAVBAR LINKS

   Each link opens the first scene of its chapter.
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

   Single source of truth for chapter animations.

   Every scene automatically inherits the animation
   assigned to its parent chapter.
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
};

/* ============================================================
   03. SCENE CONFIGURATION

   chapter:
   Determines which chapter the scene belongs to.

   background:
   "cinematic" — Full environment artwork.
   "grain"     — Persistent ASCII background.

   mirrored:
   false — Text on the left.
   true  — Text on the right.

   Animation strategies are intentionally NOT defined
   here because they belong to chapters, not scenes.
============================================================ */

export const pageConfig = {
  /* ----------------------------------------------------------
     HOME
  ---------------------------------------------------------- */

  home: {
    chapter: "home",
    label: "Introduction",
    background: "cinematic",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     CHAPTER 01 — ABOUT ME
  ---------------------------------------------------------- */

  about: {
    chapter: "about",
    label: "Chapter Introduction",
    background: "grain",
    mirrored: true,
  },

  origin: {
    chapter: "about",
    label: "The Origin",
    background: "grain",
    mirrored: false,
  },

  experience: {
    chapter: "about",
    label: "The Craft",
    background: "grain",
    mirrored: true,
  },

  beyond: {
    chapter: "about",
    label: "Beyond the Code",
    background: "grain",
    mirrored: false,
  },

  profile: {
    chapter: "about",
    label: "Personal Profile",
    background: "cinematic",
    mirrored: true,
  },

  /* ----------------------------------------------------------
     CHAPTER 02 — PROJECTS
  ---------------------------------------------------------- */

  projects: {
    chapter: "projects",
    label: "Selected Work",
    background: "cinematic",
    mirrored: false,
  },

  exhibition: {
    chapter: "projects",
    label: "Project Exhibition",
    background: "grain",
    mirrored: true,
  },

  github: {
    chapter: "projects",
    label: "GitHub Activity",
    background: "grain",
    mirrored: false,
  },
};

/* ============================================================
   04. SCENE NAVIGATION ORDER

   Object.keys preserves the declaration order above.

   The navigation controller uses this sequence for
   forward and backward navigation.
============================================================ */

export const pageOrder = Object.keys(pageConfig);

/* ============================================================
   05. RESOLVE CURRENT PAGE

   Read the URL hash and validate it against the
   registered scenes.

   Invalid or missing hashes fall back to Home.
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

   Multiple cinematic scenes can belong to one chapter.

   Example:
   "origin"     → "about"
   "experience" → "about"
   "exhibition" → "projects"

   This also keeps the correct Navbar link active.
============================================================ */

export function getCurrentChapter(page) {
  return pageConfig[page]?.chapter ?? "home";
}

/* ============================================================
   07. RESOLVE CHAPTER ANIMATION

   Determine the animation from the destination
   scene's parent chapter.

   This ensures consistent animation behaviour across
   scrolling, Navbar navigation and reverse navigation.

   Example:
   getChapterAnimation("origin")     → "mirror"
   getChapterAnimation("profile")    → "mirror"
   getChapterAnimation("exhibition") → "assembly"
   getChapterAnimation("home")       → "collapse"
============================================================ */

export function getChapterAnimation(page) {
  const chapter = getCurrentChapter(page);

  return chapterConfig[chapter]?.animation
    ?? chapterConfig.home.animation;
}