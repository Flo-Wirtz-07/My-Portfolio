/* ============================================================
   MY PORTFOLIO
   Application Entry
============================================================ */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

/* Local Fonts */

import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";

/* Global Styles */

import "./index.css";

/* Application */

import App from "./App";
import { useThemeStore } from "./stores/themeStore";

/* ============================================================
   Theme Synchronisation
============================================================ */

function applyTheme() {
  document.documentElement.dataset.theme =
    useThemeStore.getState().theme;
}

applyTheme();

const unsubscribe = useThemeStore.subscribe(
  (state, previousState) => {
    if (state.theme !== previousState.theme) {
      applyTheme();
    }
  }
);

/* Vite Hot Reload Cleanup */

if (import.meta.hot) {
  import.meta.hot.dispose(unsubscribe);
}

/* ============================================================
   Render Application
============================================================ */

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);