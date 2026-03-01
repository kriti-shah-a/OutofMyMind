# Out of my Mind

A pixelated pink scrapbook-style journaling web app for transitional moments. **Designathon prototype** — polished, interactive, and navigable end-to-end. No backend, no AI.

## How to run

```bash
npm install
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`). **Tap the journal cover** to open → enter your name if needed (fake login) → you're in.

## Features

- **Opening experience** — Landing is a closed journal cover ("Out of My Mind", "Tap to open"). Tap to animate the cover opening, then go to login or dashboard.
- **Journal entries** — Create entries with optional title, body, mood, tags, and **optional photo** (placeholders or upload). **Photo Lab** on each entry: tint color + opacity, brightness, contrast, saturation, duotone. Polaroid-style frame. Entries list is a **stacked paper / two-page spread** with flip between pages; **Today** quick-add card at top. Entry detail looks like a **single journal page** (margin lines, date at top, bookmark for highlighted). New entry uses a **blank page** layout with typewriter-style focus.
- **Streak counter** — Consecutive days with at least one entry. Milestone celebrations (3, 7, 14 days) with confetti.
- **Chapters** — Life phases with name, dates, color. One active chapter; new entries assign to it.
- **Activities** (formerly Ground Me) — Browse by category: Waiting Room, First Day, Uncertainty, Move, Quick Reset (2 min). Each activity has steps and a progress indicator; completion shows a pixel **DONE** stamp. History saved locally. No AI.
- **Future Me** — Compose messages with a "deliver on" date; sealed until then, then open and read.
- **Settings** — Display name, data notice, logout (returns to opening journal).

## Data storage

All data is stored in the browser only:

- **localStorage** keys: `oom_user`, `oom_chapters`, `oom_activeChapterId`, `oom_entries`, `oom_highlights`, `oom_streak`, `oom_futureMessages`, `oom_activityHistory`, `oom_seeded`, `oom_lastCelebratedStreak`.

No server, no database, no account. Clearing site data resets the scrapbook.

## Tech stack

- React 18 + Vite
- React Router
- CSS Modules + global pixel theme (Press Start 2P, VT323)
- Framer Motion (animations)
- Lucide React (icons)

## No AI, no backend

This prototype does **not** use any AI (no chatbots, no LLM calls, no "AI-generated" content). It does **not** use a backend or server; everything runs in the browser with localStorage.
