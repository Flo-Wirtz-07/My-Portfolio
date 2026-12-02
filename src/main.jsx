
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Space Grotesk font weights
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";

// JetBrains Mono font weights
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

// Global styles
import "./index.css";

// Environment provider
import { EnvironmentProvider } from "./context/EnvironmentContext.jsx";

// Root component
import App from "./App.jsx";

// Find the HTML root element
const rootElement = document.getElementById("root");

// Create the React root
const root = createRoot(rootElement);

// Render the application
root.render(
  <StrictMode>
    <EnvironmentProvider>
      <App />
    </EnvironmentProvider>
  </StrictMode>
);
