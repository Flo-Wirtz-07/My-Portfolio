/* ========================================
   BR.10 — Application Entry Component
======================================== */

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";

import "./App.css";

function App() {
  return (
    <>
      {/* Global floating navigation. */}
      <Navbar />

      {/* Main portfolio content. */}
      <main className="app">

        {/* Phase 04 — Cinematic introduction. */}
        <Hero />

        {/* Future portfolio sections:
            About
            Experience
            Tech Stack
            Projects
            Playground
            Contact
        */}

      </main>
    </>
  );
}

export default App;