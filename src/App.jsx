/* ========================================
   BR.10 — Application Entry Component

   Manages independent page navigation
   and provides a persistent Navbar.
======================================== */

import { useEffect, useState } from "react";

import Navbar from "./components/navbar/Navbar";
import About from "./components/about/About";

import "./App.css";


/* ========================================
   Page Configuration
======================================== */

const PAGES = {

  home: {
    strategy: "collapse",
    mirrored: false,
  },

  about: {
    strategy: "mirror",
    mirrored: true,
  },

  projects: {
    strategy: "assembly",
    mirrored: false,
  },

  playground: {
    strategy: "glitch",
    mirrored: true,
  },

  contact: {
    strategy: "signal",
    mirrored: false,
  },

};


/* ========================================
   Resolve Current Page

   Supports direct URLs, browser history
   and the existing Navbar hash links.
======================================== */

function getCurrentPage() {

  const hash = window.location.hash
    .replace(/^#\/?/, "")
    .toLowerCase();

  return Object.hasOwn(PAGES, hash)
    ? hash
    : "home";

}


/* ========================================
   Application
======================================== */

function App() {

  /* Requested destination page. */

  const [requestedPage, setRequestedPage] =
    useState(getCurrentPage);


  /* ========================================
     Navigation Listener

     The existing Navbar updates the URL
     hash. Listen for these changes without
     modifying its visual implementation.
  ======================================== */

  useEffect(() => {

    function handleNavigation() {

      setRequestedPage(getCurrentPage());

    }

    window.addEventListener(
      "hashchange",
      handleNavigation
    );

    return () => {

      window.removeEventListener(
        "hashchange",
        handleNavigation
      );

    };

  }, []);


  /* ========================================
     Programmatic Navigation

     Allows Hero buttons and future page
     components to request a destination.
  ======================================== */

  function navigate(page) {

    if (!Object.hasOwn(PAGES, page)) return;

    window.location.hash = page;

  }


  /* ========================================
     Application Layout
  ======================================== */

  return (

    <>

      {/* Persistent floating navigation. */}

      <Navbar />


      {/* Shared cinematic page controller. */}

      <main className="app">

        <About

          requestedPage={requestedPage}

          pageConfig={PAGES}

          onNavigate={navigate}

        />

      </main>

    </>

  );

}

export default App;