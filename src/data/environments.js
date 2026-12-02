
// ==========================================
// BR.10 — Environment Configuration
// ==========================================

// Background assets
import elysiumImage from "../assets/images/hero/temple-saturn.jpg";
import genesisImage from "../assets/images/hero/genesis-hand.jpg";
import aeternumImage from "../assets/images/hero/aeternum-colosseum.jpg";

// Default environment for first-time visitors
export const DEFAULT_ENVIRONMENT = "elysium";

// Key used to store the visitor's preference
export const ENVIRONMENT_STORAGE_KEY = "br10-environment";

// Available environments
export const environments = [
  {
    id: "elysium",
    name: "Elysium",
    title: "The Explorer",
    description: "Beyond what is known.",
    image: elysiumImage,
    accent: "#c4a7e7",
    position: "65% center",
  },
  {
    id: "genesis",
    name: "Genesis",
    title: "The Creator",
    description: "Everything begins with an idea.",
    image: genesisImage,
    accent: "#e8a0bf",
    position: "65% center",
  },
  {
    id: "aeternum",
    name: "Aeternum",
    title: "The Architect",
    description: "Built to endure.",
    image: aeternumImage,
    accent: "#83b4f5",
    position: "65% center",
  },
];

// Find an environment using its ID
export function getEnvironment(id) {
  return environments.find(
    (environment) => environment.id === id
  );
}
