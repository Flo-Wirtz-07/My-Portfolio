
<div align="center">

# BR.10 — Beyond the Binary

**Human. Engineer. Explorer.**

An immersive personal portfolio exploring the intersection of
cloud, code, creativity and football.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-20232A?style=for-the-badge&logo=vite&logoColor=646CFF)
![JavaScript](https://img.shields.io/badge/JavaScript-20232A?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Motion](https://img.shields.io/badge/Motion-20232A?style=for-the-badge&logo=framer&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-20232A?style=for-the-badge&logo=css3&logoColor=1572B6)

![Status](https://img.shields.io/badge/Status-In_Development-c4a7e7?style=flat-square)
![Version](https://img.shields.io/badge/Version-0.1.0-c4a7e7?style=flat-square)

*Different pitch. Same passion.*

</div>

---

## 01. Overview

BR.10 — Beyond the Binary is a personal portfolio designed
as an interactive digital experience rather than a conventional
scroll-based website.

It brings together my professional journey, technical interests,
personal identity and passion for football through cinematic
transitions, dynamic environments and interactive storytelling.

The objective is simple: build something that represents not
only what I do, but also how I think, learn and create.

---

## 02. Design Philosophy

The portfolio is built around four principles:

- **Identity** — A personal experience rather than a generic template.
- **Engineering** — Modular architecture and reusable components.
- **Motion** — Meaningful animations that connect different experiences.
- **Exploration** — An interface that encourages curiosity and discovery.

Every interaction is intended to contribute to the overall
experience without compromising usability.

---

## 03. Key Features

### Cinematic Chapter Engine

A shared navigation engine connects independent portfolio
sections through animated scene transitions.

- ASCII-based image deconstruction and reconstruction.
- Particle-driven foreground text transitions.
- Chapter-specific animation strategies.
- Persistent environment backgrounds.
- Mouse, keyboard and touch navigation.
- Reduced-motion accessibility support.

### Dynamic Environments

Three distinct visual environments allow visitors to personalise
their experience.

| Environment | Visual Identity | Accent |
| :--- | :--- | :--- |
| Elysium | Monochrome, celestial and architectural | Lavender |
| Genesis | Expressive, dramatic and atmospheric | Rose |
| Aeternum | Timeless, monumental and cinematic | Blue |

Each environment maintains a consistent visual identity across
the portfolio.

### Liquid Glass Interface

A glass-inspired interface with soft motion and translucent
surfaces.

- Floating navigation capsules.
- Interactive social orbit.
- Environment switching controls.
- Spring-based micro-interactions.
- Responsive navigation layouts.

### Professional Experience

A company-centric presentation of my engineering journey.

- Employment history and career progression.
- Expandable responsibilities and contributions.
- Interactive technology carousel.
- Technology-specific usage information.
- Independently scrollable experience content.

### Personal Identity

An interactive introduction to the person behind the engineering.

- Professional interests and technical exploration.
- Interactive profile modules.
- Personalised illustrated avatar.
- Football-inspired storytelling.
- Multilingual greetings.

---

## 04. Technology Stack

| Technology | Purpose |
| :--- | :--- |
| React | Component-based user interface |
| Vite | Development server and production bundling |
| JavaScript | Application logic and interaction |
| Motion | Animation and spring-based interactions |
| CSS3 | Styling, responsive layouts and visual effects |
| Canvas API | ASCII particle rendering |
| React Context | Shared environment state |
| Lucide React | Interface iconography |
| React Icons | Technology and brand iconography |
| Devicon | Professional technology icons |
| Git & GitHub | Version control and source management |

---

## 05. Application Architecture

The application follows a modular, component-driven architecture.

```text
Application
│
├── Persistent Navigation
│   ├── Social Orbit
│   ├── Section Navigation
│   └── Environment Switcher
│
├── Cinematic Layout
│   ├── Chapter Navigation Engine
│   ├── ASCII Particle Engine
│   ├── Scene Indicator
│   │
│   └── Portfolio Chapters
│       ├── Home
│       ├── About
│       ├── Experience
│       ├── Projects
│       ├── Bookshelf
│       └── GitHub
│
└── Shared Environment Context
    ├── Elysium
    ├── Genesis
    └── Aeternum
```

The cinematic layout coordinates navigation, scene visibility,
animation progress and particle rendering while individual
chapters remain responsible for their own content and presentation.

This separation allows new sections to be introduced without
rebuilding the entire navigation system.

---

## 06. Project Structure

```text
My-Portfolio/
│
├── public/
│
├── src/
│   ├── assets/
│   │   ├── audio/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── about/
│   │   ├── ascii/
│   │   ├── bookshelf/
│   │   ├── common/
│   │   ├── environment/
│   │   ├── experience/
│   │   ├── github/
│   │   ├── hero/
│   │   ├── navbar/
│   │   ├── navigation/
│   │   ├── projects/
│   │   ├── techstack/
│   │   └── unfold/
│   │
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── styles/
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

### Separation of Responsibilities

| Directory | Responsibility |
| :--- | :--- |
| `assets/` | Images, fonts and media resources |
| `components/` | Independent UI components and portfolio chapters |
| `context/` | Shared application state |
| `data/` | Configuration and structured portfolio content |
| `hooks/` | Reusable React logic |
| `layouts/` | Scene composition and navigation orchestration |
| `styles/` | Global styling and design tokens |
| `utils/` | Shared utilities and animation configuration |

---

## 07. Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Flo-Wirtz-07/My-Portfolio.git
cd My-Portfolio
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development address is usually:

```text
http://localhost:5173
```

### Create a Production Build

```bash
npm run build
```

The production-ready application will be generated inside
the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

---

## 08. Development Workflow

The project uses a branch-based development workflow.

| Branch | Purpose |
| :--- | :--- |
| `main` | Stable and verified project checkpoints |
| `feat/unified-portfolio` | Active feature development |

New functionality is developed and tested on the feature branch
before being integrated into the main branch.

The development process prioritises:

- Modular and maintainable code.
- Meaningful documentation and comments.
- Reusable components and utilities.
- Incremental feature development.
- Production build verification.
- Consistent visual and interaction design.

---

## 09. Development Roadmap

### Portfolio Chapters

- [x] 01 — Home
- [x] 02 — Behind the Binary
- [x] 03 — Professional Experience
- [ ] 04 — Project Showcase
- [ ] 05 — Bookshelf
- [ ] 06 — GitHub Showcase

### Experience & Engineering

- [x] Dynamic environment system
- [x] Liquid glass navigation
- [x] Interactive social orbit
- [x] ASCII particle rendering engine
- [x] Cinematic chapter navigation
- [x] Professional technology carousel
- [ ] Bidirectional animation consistency
- [ ] The Final Unfold
- [ ] PROJECT10 — The Final Kick
- [ ] Final responsive design audit
- [ ] Accessibility and performance optimisation
- [ ] Production deployment

---

## 10. PROJECT10 — The Final Kick

> A little football. A little engineering. A lot of curiosity.

An upcoming interactive experience inspired by my passion
for football.

PROJECT10 will combine game mechanics, creative interactions
and software engineering within the portfolio.

More details will be revealed as development progresses.

---

## 11. About the Developer

**Bishal Ranjan Ray**

Cloud Platform Engineer at Fidelity International.

Exploring software engineering, cloud infrastructure,
automation, intelligent systems and system design.

Outside engineering, football remains one of my biggest
sources of inspiration — a constant reminder of creativity,
discipline, teamwork and continuous improvement.

**Bhubaneswar → Gurugram**

[GitHub](https://github.com/Flo-Wirtz-07)

---

## 12. Project Status

BR.10 is currently under active development.

The portfolio is an evolving personal engineering project.
New features, architectural improvements and visual
refinements will be introduced incrementally.

---

<div align="center">

### BR.10

**BEYOND THE BINARY**

Built with curiosity. Driven by passion.

*The game never stops.*

</div>
