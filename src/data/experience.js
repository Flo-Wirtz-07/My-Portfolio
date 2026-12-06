/* ============================================================
   BR.10 — Professional Experience Data

   Each company contains its complete professional history,
   career progression, contributions and technology stack.

   This data-driven structure allows new employers,
   promotions and achievements to be added without
   modifying the Experience component.
============================================================ */

export const employers = [
  {
    /* ========================================================
       01. Company Identity
    ======================================================== */

    id: "fidelity",
    name: "Fidelity International",

    title: "Cloud Platform Engineer",
    period: "Aug 2024 — Present",
    location: "Gurugram, India",
    current: true,


    /* ========================================================
       02. Career Progression

       Professional growth within the same organisation.
    ======================================================== */

    progression: [
      {
        label: "L1",
        date: "Aug 2024",
      },
      {
        label: "L2",
        date: "Oct 2026",
      },
    ],


    /* ========================================================
       03. Professional Summary

       A concise introduction to the engineering role.
    ======================================================== */

    summary:
      "Engineering reliable cloud platforms with Microsoft Azure, with a focus on infrastructure, automation, and platform resilience.",


    /* ========================================================
       04. Professional Contributions

       Actual engineering responsibilities, achievements
       and measurable outcomes will be added later.
    ======================================================== */

    contributions: [],


    /* ========================================================
       05. Professional Technology Stack

       Technologies used throughout the employment period.

       The usage property provides additional context
       when hovering over a technology icon.
    ======================================================== */

    technologies: [
      {
        name: "Azure",
        icon: "azure/azure-original.svg",
        usage: "Cloud Platform Engineering",
      },
    ],
  },
];