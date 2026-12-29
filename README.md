# NOOK

**A little home for your life.** NOOK is a cinematic personal workspace for daily plans, notes, goals and routines. Its animated landscapes and responsive interface make the workspace feel alive.

## Features

- Animated welcome experience and personalized dashboard
- Daily planner with task dates, times and priorities
- Notes with pinning and goal links
- Goals with milestones and progress tracking
- Recurring routines and a garden that grows with completions
- Workspace themes, local persistence, and JSON import and export
- Responsive layouts and support for reduced-motion preferences

## Getting started

Use Node.js 22.13 or newer and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```sh
pnpm typecheck
pnpm test
pnpm build
```

To run the production build locally, use `pnpm start`.

## Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Select the Next.js framework preset and the repository root.
3. Use Node.js 24 and the default build settings. Vercel detects pnpm from the lockfile and package manager declaration.
4. Deploy. Set `main` as the production branch in the project settings.

No environment variables or external services are required for this version.

## Data and scope

Workspace data is saved in the current browser's local storage. It does not sync between devices or accounts. Clearing browser storage can erase it. Use **Export workspace** in the profile menu to keep a JSON backup and **Import workspace** to restore it. There is currently no account system or server database.

## Project structure

| Directory | Purpose |
| --- | --- |
| `app/` | Next.js application and shared styles |
| `components/` | Workspace views, editors and animated artwork |
| `lib/` | Workspace model, date helpers and import validation |
| `tests/` | Workspace model tests |
| `docs/` | Historical product discovery and reference notes |
