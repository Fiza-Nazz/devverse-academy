<div align="center">

# DevVerse Academy

### Pakistan's Next-Generation Tech Academy

**Learn. Build. Get Hired.**

*A premium learning platform built for the future of work — AI agents, full-stack development,
automation, and the modern dev toolkit. Crafted with a world-class UI/UX and a single mission:*

> *To turn ambitious Pakistani students into industry-ready developers.*

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Resend](https://img.shields.io/badge/Resend-Email%20API-000?logo=maildotru&logoColor=white)](https://resend.com/)
[![License](https://img.shields.io/badge/license-Proprietary-blueviolet)](#license)

</div>

---

## About the Academy

**DevVerse Academy** is a Karachi-based technology academy founded in 2026 with one simple
belief — **the next decade belongs to those who learn the right skills today.**

While most institutes still teach outdated curriculum, DevVerse focuses entirely on the
technologies that are reshaping the world right now: **AI agents, full-stack web development,
prompt engineering, automation, and modern dev tooling.** Every module is project-first, every
mentor is an active practitioner, and every student joins a small, focused cohort where they
actually matter.

We don't claim massive numbers — we've just opened our doors. What we offer is real:
a future-ready curriculum, live mentorship, and a system built around one outcome —
**graduating job-ready, portfolio-ready developers.**

---

## What This Repository Contains

This is the **official website** of DevVerse Academy — a fully custom, production-grade
Next.js 16 application featuring a premium UI/UX redesign, smooth 3D animations, glassmorphism
surfaces, magnetic interactions, and a working enrollment pipeline backed by transactional email.

### Highlights

- **World-class UI/UX** — every section hand-crafted with attention to typography, spacing,
  motion, and micro-interactions.
- **3D & glassmorphism effects** — interactive tilt cards, mesh gradients, animated orbs,
  cursor-following spotlights, and a floating 3D academy scene in the hero.
- **Premium typography stack** — Inter (sans), Instrument Serif (display), JetBrains Mono (code).
- **Fully responsive** — fluid grids and breakpoints from 360px mobile up to ultra-wide desktops.
- **GSAP-powered scroll animations** — reveal effects, magnetic hover states, scroll-triggered
  entrances.
- **Working enrollment form** — server-side validation, premium HTML email template, and
  reliable delivery via Resend with proper error capture.
- **SEO-ready** — full Open Graph metadata, semantic HTML, and meaningful page titles.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **UI Library** | React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + scoped CSS-in-JS |
| **Animations** | GSAP + native CSS keyframes |
| **3D / Graphics** | Three.js, custom SVG illustrations |
| **Email Delivery** | Resend API |
| **Fonts** | Inter, Instrument Serif, JetBrains Mono (via `next/font/google`) |
| **Linting** | ESLint 9 (Next.js config) |

---

## Page Sections

| Section | Purpose |
|---------|---------|
| **Navbar** | Floating glassmorphism pill with magnetic CTA, mega dropdown, scroll progress indicator |
| **Hero** | Split layout — bold headline + animated 3D academy scene with orbiting tech badges |
| **About** | Future-focused story, feature grid with 3D tilt card, and a 6-stage career roadmap |
| **Courses** | Six future-ready tracks — AI, Full-Stack, Python, OpenAI Agents, Prompt Engineering, N8N |
| **Enroll** | Premium multi-field form with live validation, progress indicator, and email confirmation |
| **Footer** | Dark premium footer with newsletter signup, magnetic socials, and back-to-top |

---

## Tracks We Offer

1. **Full-Stack Web Development** — modern React, Next.js, Node, databases, deployment.
2. **AI & Machine Learning** — practical model building, deployment, and integration.
3. **Python Programming** — from fundamentals to data science and automation.
4. **OpenAI Agents SDK** — build production-grade AI agents that actually do work.
5. **Prompt Engineering** — the new core skill for working with LLMs effectively.
6. **N8N Automation** — visual workflow automation for businesses and side-projects.

---

## Getting Started Locally

### Prerequisites

- Node.js **20+**
- npm **10+** (or pnpm / yarn / bun)
- A [Resend](https://resend.com/) account (free tier works) for email delivery

### 1. Clone & install

```bash
git clone https://github.com/Fiza-Nazz/devverse-academy.git
cd devverse-academy
npm install
```

### 2. Configure environment

Create a file named `.env.local` in the project root:

```bash
# Required — your Resend API key
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx

# Optional — override the notification recipient and sender
ENROLL_NOTIFY_EMAIL=youraddress@gmail.com
RESEND_FROM=DevVerse Academy <onboarding@resend.dev>
```

> **Important — Resend sandbox limitations**
> While your domain isn't verified on Resend, the API can **only deliver to the email
> address that registered the Resend account**. To send to any recipient, verify your
> domain at [resend.com/domains](https://resend.com/domains) and update `RESEND_FROM`
> to use that domain.

### 3. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

### 4. Production build

```bash
npm run build
npm run start
```

---

## Project Structure

```
academy/
├── app/
│   ├── api/
│   │   └── enroll/
│   │       └── route.ts        # Enrollment endpoint + premium email template
│   ├── Components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Courses.tsx
│   │   ├── Enroll.tsx
│   │   └── Footer.tsx
│   ├── globals.css             # Design tokens + base styles
│   ├── layout.tsx              # Root layout, fonts, metadata
│   └── page.tsx                # Home page composition
├── public/
│   └── logo.png
├── .env.local                  # Local-only — never committed
├── package.json
├── tsconfig.json
└── README.md
```

---

## Design System

All design tokens live in `app/globals.css` as CSS custom properties:

- **Brand palette** — `--brand`, `--brand-2`, `--ink`, `--bg`, `--muted`
- **Gradients** — `--grad-brand`, `--grad-aurora`, `--grad-glass`
- **Shadow scale** — `--shadow-xs` → `--shadow-xl`
- **Radius scale** — `--r-sm` → `--r-xl`, `--r-pill`
- **Easing curves** — `--ease`, `--ease-out`, `--spring`

This makes the entire site easy to re-theme or extend without touching individual components.

---

## Roadmap

- [x] Premium UI/UX redesign — Hero, About, Courses, Enroll, Footer
- [x] Working enrollment API with Resend integration
- [x] Premium HTML email template (boarding-pass style)
- [x] Full mobile responsiveness
- [ ] Multi-step enrollment wizard
- [ ] Instructor profile pages
- [ ] Student dashboard (post-enrolment)
- [ ] Course landing pages with curriculum breakdown
- [ ] Blog / resources section
- [ ] Payment integration

---

## Contact

**DevVerse Academy**

- **Email** — fizanaazz321@gmail.com
- **Phone** — +92 371 002 6378
- **Location** — Karachi, Pakistan
- **Instagram** — [@devverse_academy](https://www.instagram.com/devverse_academy/)

---

## License

This project is **proprietary** and the intellectual property of DevVerse Academy.
All rights reserved. The codebase is shared publicly for portfolio and reference purposes
only — please do not redistribute, repackage, or relaunch as a competing academy product
without written permission.

---

<div align="center">

**Built with care in Karachi, Pakistan.**

*Ready to launch your tech career? [Enroll today](#enroll).*

</div>
