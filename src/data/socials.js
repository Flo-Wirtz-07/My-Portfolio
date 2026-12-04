/* ============================================================
   BR.10 — Social Links Configuration

   Defines the social platforms displayed in the Social Orbit.

   Configuration properties:
   - id: Identifies the corresponding SVG icon.
   - label: Text displayed in the tooltip.
   - href: Destination URL or email address.
   - angle: Angular position along the orbit.
   - colors: Gradient colours for the liquid glass effect.

   Empty URLs keep their corresponding buttons disabled.
============================================================ */

export const socialLinks = [
  /* --------------------------------------------------------
     01. GitHub — Source code and projects
  -------------------------------------------------------- */

  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Flo-Wirtz-07",
    angle: 90,
    colors: ["#16161d", "#777780"],
  },

  /* --------------------------------------------------------
     02. LinkedIn — Professional networking
  -------------------------------------------------------- */

  {
    id: "linkedin",
    label: "LinkedIn",
    href: "",
    angle: 67.5,
    colors: ["#0759a5", "#69b9ff"],
  },

  /* --------------------------------------------------------
     03. X — Social networking
  -------------------------------------------------------- */

  {
    id: "x",
    label: "X",
    href: "",
    angle: 45,
    colors: ["#080808", "#666666"],
  },

  /* --------------------------------------------------------
     04. Instagram — Personal social profile
  -------------------------------------------------------- */

  {
    id: "instagram",
    label: "Instagram",
    href: "",
    angle: 22.5,
    colors: ["#a72b91", "#ffb05e"],
  },

  /* --------------------------------------------------------
     05. Email — Direct professional communication

     The mailto: protocol launches the visitor's configured
     email application with the recipient already filled in.

     Replace YOUR_EMAIL_ADDRESS with your actual email.
  -------------------------------------------------------- */

  {
    id: "email",
    label: "Email",
    href: "mailto:YOUR_EMAIL_ADDRESS",
    angle: 0,
    colors: ["#7052b5", "#c4a7e7"],
  },
];