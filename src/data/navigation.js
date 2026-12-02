// ========================================
// Navigation configuration
// ========================================

import {
  House,
  UserRound,
  Layers3,
  Gamepad2,
  Mail,
} from "lucide-react";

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
  {
    id: "playground",
    label: "Playground",
    href: "#playground",
    icon: Gamepad2,
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    icon: Mail,
  },
];