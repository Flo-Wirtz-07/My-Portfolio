/* ============================================================
   COMPONENT: TECHNOLOGY CONFIGURATION
   FILE: technologies.js
   PROJECT: BR.10 — Beyond the Binary
   ============================================================

   PURPOSE
   ------------------------------------------------------------
   Maintains a central collection of technologies displayed
   inside the animated Tech Stack Marquee.

   Separating technology data from presentation allows
   technologies to be added, removed or reordered without
   modifying the component's rendering logic.

   ============================================================ */


/* ============================================================
   01. SIMPLE ICONS IMPORTS
   ============================================================ */

/*
 * Simple Icons provides technology-specific brand logos.
 *
 * Only the icons required by the marquee are imported.
 */

import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiDocker,
  SiGit,
  SiGithub,
  SiTerraform,
  SiLinux,
  SiNodedotjs,
  SiPython,
  SiKubernetes,
  SiVite,
} from "react-icons/si";


/* ============================================================
   02. FONT AWESOME ICONS
   ============================================================ */

/*
 * SiCss3 is unavailable in the installed Simple Icons
 * collection.
 *
 * Use the Font Awesome CSS3 logo as an alternative
 * without introducing another package dependency.
 */

import { FaCss3Alt } from "react-icons/fa";


/* ============================================================
   03. VISUAL STUDIO CODE ICONS
   ============================================================ */

/*
 * Provides additional icons for Microsoft technologies.
 */

import {
  VscAzure,
  VscTerminalPowershell,
} from "react-icons/vsc";


/* ============================================================
   04. TECHNOLOGY CONFIGURATION
   ============================================================ */

/*
 * Each technology contains four properties:
 *
 * id:
 *   Unique identifier used by React when rendering lists.
 *
 * name:
 *   Human-readable technology name.
 *
 * icon:
 *   React component responsible for rendering the logo.
 *
 * color:
 *   Original brand colour revealed during hover.
 */

export const technologies = [
  {
    id: "azure",
    name: "Azure",
    icon: VscAzure,
    color: "#0089D6",
  },

  {
    id: "react",
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },

  {
    id: "javascript",
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },

  {
    id: "html",
    name: "HTML5",
    icon: SiHtml5,
    color: "#E34F26",
  },

  {
    id: "css",
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },

  {
    id: "docker",
    name: "Docker",
    icon: SiDocker,
    color: "#2496ED",
  },

  {
    id: "kubernetes",
    name: "Kubernetes",
    icon: SiKubernetes,
    color: "#326CE5",
  },

  {
    id: "terraform",
    name: "Terraform",
    icon: SiTerraform,
    color: "#844FBA",
  },

  {
    id: "linux",
    name: "Linux",
    icon: SiLinux,
    color: "#FCC624",
  },

  {
    id: "powershell",
    name: "PowerShell",
    icon: VscTerminalPowershell,
    color: "#5391FE",
  },

  {
    id: "git",
    name: "Git",
    icon: SiGit,
    color: "#F05032",
  },

  {
    id: "github",
    name: "GitHub",
    icon: SiGithub,
    color: "#FFFFFF",
  },

  {
    id: "nodejs",
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#5FA04E",
  },

  {
    id: "python",
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
  },

  {
    id: "vite",
    name: "Vite",
    icon: SiVite,
    color: "#646CFF",
  },
];


/* ============================================================
   END OF TECHNOLOGY CONFIGURATION
   ============================================================ */