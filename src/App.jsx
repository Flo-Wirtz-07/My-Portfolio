/* ========================================
   BR.10 — Application Entry Component
======================================== */

import Navbar from "./components/navbar/Navbar";
import About from "./components/about/About";

import "./App.css";

function App() {
  return (
    <>
      {/* Global floating navigation. */}
      <Navbar />

      {/* Main portfolio content. */}
      <main className="app">

        {/* Phase 05 — Personal journey. */}
        <About />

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