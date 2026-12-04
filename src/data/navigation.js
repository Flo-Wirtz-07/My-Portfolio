/* ============================================================
   BR.10 — Navigation Configuration

   Centralised configuration for the portfolio's public pages.

   Responsibilities:
   - Define the navigation links and their icons.
   - Maintain the page sequence for wheel navigation.
   - Validate URL hashes for direct page navigation.

   Both the Navbar and ASCII SHIFT controller consume this
   configuration to keep navigation behaviour consistent.
============================================================ */

import { House, UserRound, Layers3 } from "lucide-react";

/* ============================================================
   01. Public Navigation Links
============================================================ */

/**
 * Defines the pages accessible through the portfolio navbar.
 *
 * The order of these entries also determines the sequence
 * used by the scroll-driven page navigation controller.
 *
 * Playground and Contact are intentionally excluded.
 */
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
   02. Page Navigation Sequence
============================================================ */

/**
 * Derive the page sequence directly from the navigation links.
 *
 * This avoids maintaining two separate lists of pages and
 * prevents the wheel navigation from accessing retired pages.
 *
 * Result:
 * ["home", "about", "projects"]
 */
export const pageOrder = navigationLinks.map(
  ({ id }) => id
);

/* ============================================================
   03. Current Page Resolution
============================================================ */

/**
 * Resolve the current page from the browser's URL hash.
 *
 * Invalid, empty or retired destinations fall back to Home.
 *
 * @returns {string} A valid public page identifier.
 */
export function getCurrentPage() {
  const hash = window.location.hash
    .replace(/^#\/?/, "")
    .toLowerCase();

  return pageOrder.includes(hash)
    ? hash
    : "home";
}