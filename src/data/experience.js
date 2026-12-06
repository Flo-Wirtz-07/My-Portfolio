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

       Represent both cloud platform engineering and
       contributions to internal InnerSource projects.
    ======================================================== */

    summary:
      "Engineering reliable cloud platforms with Microsoft Azure, exploring automation and infrastructure at scale, and contributing to software and AI initiatives through InnerSource.",


    /* ========================================================
       04. Professional Contributions

       Detailed engineering responsibilities, InnerSource
       contributions and measurable achievements will
       be added later.
    ======================================================== */

    contributions: [],


    /* ========================================================
       05. Professional Technology Stack

       Combined technologies across cloud platform
       engineering, DevOps and InnerSource contributions.

       The usage property provides additional context
       when hovering over each technology icon.
    ======================================================== */

    technologies: [
      /* ------------------------------------------------------
         05.1 — Cloud Platform & Infrastructure
      ------------------------------------------------------ */

      {
        name: "Azure",
        icon: "azure/azure-original.svg",
        usage: "Cloud platform engineering",
      },
      {
        name: "Terraform",
        icon: "terraform/terraform-original.svg",
        usage: "Infrastructure as Code",
      },


      /* ------------------------------------------------------
         05.2 — Containers & Orchestration
      ------------------------------------------------------ */

      {
        name: "Docker",
        icon: "docker/docker-original.svg",
        usage: "Application containerisation",
      },
      {
        name: "Kubernetes",
        icon: "kubernetes/kubernetes-original.svg",
        usage: "Container orchestration",
      },


      /* ------------------------------------------------------
         05.3 — CI/CD & DevOps
      ------------------------------------------------------ */

      {
        name: "Azure DevOps",
        icon: "azuredevops/azuredevops-original.svg",
        usage: "CI/CD and engineering workflows",
      },
      {
        name: "GitHub Actions",
        icon: "githubactions/githubactions-original.svg",
        usage: "Workflow automation",
      },


      /* ------------------------------------------------------
         05.4 — Operating Systems & Automation
      ------------------------------------------------------ */

      {
        name: "Linux",
        icon: "linux/linux-original.svg",
        usage: "Linux environments",
      },
      {
        name: "Python",
        icon: "python/python-original.svg",
        usage: "Automation and software development",
      },
      {
        name: "PowerShell",
        icon: "powershell/powershell-original.svg",
        usage: "Cloud infrastructure automation",
      },
      {
        name: "Bash",
        icon: "bash/bash-original.svg",
        usage: "Shell scripting and automation",
      },


      /* ------------------------------------------------------
         05.5 — Version Control & Collaboration
      ------------------------------------------------------ */

      {
        name: "Git",
        icon: "git/git-original.svg",
        usage: "Source code version control",
      },
      {
        name: "GitHub",
        icon: "github/github-original.svg",
        usage: "Collaborative InnerSource development",
      },


      /* ------------------------------------------------------
         05.6 — Software Engineering

         Technologies used through InnerSource
         application development initiatives.
      ------------------------------------------------------ */

      {
        name: "React",
        icon: "react/react-original.svg",
        usage: "Frontend application development",
      },
      {
        name: "JavaScript",
        icon: "javascript/javascript-original.svg",
        usage: "Application logic and development",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss/tailwindcss-original.svg",
        usage: "Modern responsive user interfaces",
      },


      /* ------------------------------------------------------
         05.7 — Artificial Intelligence & Machine Learning

         Technologies associated with AI-focused
         InnerSource contributions.
      ------------------------------------------------------ */

      {
        name: "Scikit-learn",
        icon: "scikitlearn/scikitlearn-original.svg",
        usage: "Machine learning and AI development",
      },
    ],
  },
];


/* ============================================================
   END — PROFESSIONAL EXPERIENCE DATA
============================================================ */