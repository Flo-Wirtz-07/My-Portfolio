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
  BriefcaseBusiness,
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
    id: "experience",
    label: "Experience",
    href: "#experience",
    icon: BriefcaseBusiness,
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

  experience: {
    // Temporary strategy until the network animation is built.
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
   03. PAGE CONFIGURATION

   Each section controls its background and orientation.

   cinematic:
   Original full-resolution environment artwork.

   grain:
   Persistent ASCII particle background.

   mirrored:
   Controls the orientation of the environment particles.
============================================================ */

export const pageConfig = {
  /* ----------------------------------------------------------
     01. HOME
  ---------------------------------------------------------- */

  home: {
    chapter: "home",
    label: "Home",
    background: "cinematic",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     02. ABOUT
  ---------------------------------------------------------- */

  about: {
    chapter: "about",
    label: "About",
    background: "grain",
    mirrored: true,
  },

  /* ----------------------------------------------------------
     03. EXPERIENCE
  ---------------------------------------------------------- */

  experience: {
    chapter: "experience",
    label: "Experience",
    background: "grain",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     04. PROJECTS
  ---------------------------------------------------------- */

  projects: {
    chapter: "projects",
    label: "Projects",
    background: "grain",
    mirrored: false,
  },

  /* ----------------------------------------------------------
     05. BOOKSHELF
  ---------------------------------------------------------- */

  bookshelf: {
    chapter: "bookshelf",
    label: "Bookshelf",
    background: "grain",
    mirrored: true,
  },

  /* ----------------------------------------------------------
     06. GITHUB
  ---------------------------------------------------------- */

  github: {
    chapter: "github",
    label: "GitHub",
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

  // Preserve compatibility with previous portfolio URLs.
  const aliases = {
    origin: "about",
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

   Determines which Navbar section should remain active
   for the currently displayed page.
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
============================================================ */

export function getChapterAnimation(page) {
  const chapter = getCurrentChapter(page);

  return chapterConfig[chapter]?.animation
    ?? chapterConfig.home.animation;
}

/* ============================================================
   END OF NAVIGATION CONFIGURATION
============================================================ */