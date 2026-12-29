<div align="center">
  <img src="./public/nook-banner.svg" alt="NOOK — A little home for your life" width="100%" />

  <p>
    <strong>A cinematic personal workspace for plans, ideas, goals and routines.</strong>
  </p>
  <p>
    <a href="https://nookverse.vercel.app/"><strong>✦ Open the live experience</strong></a>
    &nbsp; · &nbsp;
    <a href="https://github.com/Yuvrajsoni7/Nook">Source code</a>
    &nbsp; · &nbsp;
    <a href="#getting-started">Getting started</a>
  </p>
  <p>
    <a href="https://github.com/Yuvrajsoni7/Nook/actions/workflows/ci.yml">
      <img src="https://github.com/Yuvrajsoni7/Nook/actions/workflows/ci.yml/badge.svg" alt="CI status" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-16-171717?logo=nextdotjs" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Deploy-Vercel-171717?logo=vercel" alt="Vercel" />
  </p>
</div>

---

## Overview

NOOK brings everyday planning into a warm, animated space. Start with a guided welcome, then organize your day, capture thoughts and track progress toward your goals. The illustrated landscapes respond to the time of day, and completed routines help the garden grow.

## Features

| Space | What you can do |
| --- | --- |
| **Overview** | See today's tasks, goals, notes and routines in a personalized dashboard. |
| **Planner** | Create and edit tasks with dates, times and priorities. |
| **Notes** | Capture ideas, pin important notes and link them to goals. |
| **Goals** | Break goals into milestones and track completion. |
| **Routines** | Schedule recurring activities and grow your garden as you complete them. |
| **Workspace** | Choose a theme and import or export your data as JSON. |

The interface adapts to smaller screens and respects the system's reduced-motion preference.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 · React 19 |
| Language | TypeScript |
| Interface | CSS · original SVG illustrations · Lucide icons |
| Storage | Browser local storage |
| Hosting | Vercel |
| Validation | Node.js test runner · GitHub Actions |

## Getting started

### Prerequisites

- Node.js 22.13 or newer
- pnpm 11.25.0

### Run locally

```sh
git clone https://github.com/Yuvrajsoni7/Nook.git
cd Nook
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) in your browser.

### Validate and build

```sh
pnpm typecheck
pnpm test
pnpm build
pnpm start
```

## Deployment

NOOK is live at **[nookverse.vercel.app](https://nookverse.vercel.app/)**.

To deploy your own instance, import this repository into Vercel, choose the Next.js preset and use the repository root. Select Node.js 24 and keep the default build settings. Set `main` as the production branch. No environment variables are required for the current version.

## Project structure

```text
app/          Next.js routes and shared styles
components/   Workspace views, editors and illustrations
lib/          Workspace model and date helpers
public/       Static artwork
tests/        Workspace model tests
docs/         Historical product and reference notes
```

## Data and privacy

Workspace data stays in the current browser's local storage. It does not sync across devices, and clearing browser data can erase it. Use **Export workspace** from the profile menu to keep a JSON backup and **Import workspace** to restore it. NOOK currently has no accounts or server database.

---

<div align="center">
  <sub>Made for a calmer, more colorful way to organize your life.</sub>
</div>
