/* ============================================================
   BR.10 — Application Entry Component

   Responsibilities:
   1. Synchronise navigation with the browser URL.
   2. Resolve the active chapter.
   3. Pass page configuration to the transition controller.
   4. Keep the navbar outside the animated scene.
============================================================ */

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import Navbar from "./components/navbar/Navbar";
import CinematicLayout from "./layouts/CinematicLayout";

import {
  getCurrentPage,
  getCurrentChapter,
  pageConfig,
  pageOrder,
} from "./data/navigation";

import "./App.css";

/* ============================================================
   01. Application Component
============================================================ */

export default function App() {
  /* Store the requested individual screen. */

  const [requestedPage, setRequestedPage] =
    useState(getCurrentPage);

  /* Resolve the parent chapter for navbar highlighting. */

  const activeChapter =
    getCurrentChapter(requestedPage);

  /* ==========================================================
     02. Browser History Synchronisation

     Every hash change updates the requested destination.

     This supports:
     - Navbar links
     - Wheel navigation
     - Direct URLs
     - Browser Back and Forward buttons
  ========================================================== */

  useEffect(() => {
    function syncPage() {
      setRequestedPage(getCurrentPage());
    }

    window.addEventListener("hashchange", syncPage);

    return () => {
      window.removeEventListener(
        "hashchange",
        syncPage
      );
    };
  }, []);

  /* ==========================================================
     03. Navigation Handler

     useCallback keeps the function reference stable between
     renders, avoiding unnecessary event listener registration.
  ========================================================== */

  const navigate = useCallback((page) => {
    if (!pageOrder.includes(page)) return;

    window.location.hash = page;
  }, []);

  /* ==========================================================
     04. Application Layout

     Navbar receives the parent chapter.

     CinematicLayout acts as our shared cinematic scene
     controller and receives the individual screen.
  ========================================================== */

  return (
    <>
      <Navbar activeSection={activeChapter} />

      <main className="app">
        <CinematicLayout
          requestedPage={requestedPage}
          pageConfig={pageConfig}
          onNavigate={navigate}
        />
      </main>
    </>
  );
}