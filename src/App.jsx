/* ============================================================
   BR.10 — Application entry
   Keeps navigation outside the animated scene and synchronizes
   URL hashes with the requested ASCII SHIFT destination.
   ============================================================ */
import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/navbar/Navbar";
import About from "./components/about/About";
import { getCurrentPage, pageOrder } from "./data/navigation";
import "./App.css";

// Public destinations only. Other strategies remain in AsciiMirror.
const PAGES = {
  home: { strategy: "collapse", mirrored: false },
  about: { strategy: "mirror", mirrored: true },
  projects: { strategy: "assembly", mirrored: false },
};

export default function App() {
  const [requestedPage, setRequestedPage] = useState(getCurrentPage);

  // Browser Back/Forward and direct hash links share the same handler.
  useEffect(() => {
    function syncPage() {
      setRequestedPage(getCurrentPage());
    }
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  // A stable callback avoids reinstalling the wheel listener unnecessarily.
  const navigate = useCallback((page) => {
    if (pageOrder.includes(page)) window.location.hash = page;
  }, []);

  return (
    <>
      <Navbar activeSection={requestedPage} />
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
