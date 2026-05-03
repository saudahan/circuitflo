# Arduino Project Tracker

A fully client-side single-page app for managing and documenting Arduino/embedded hardware projects. All data lives in your browser's `localStorage` — no server or account required.

## Features

- **Project table** with status and difficulty badges; click any row to open the detail panel
- **Slide-in detail panel** (~85 % screen width, up to 1100 px) with a one-click full-screen expand mode
- **Editable per-project**: documentation, notes & research, circuit diagram image upload, and Arduino C++ code with live syntax highlighting and a Copy button
- **Sidebar filters**: All / Completed / In Progress / Not Started, plus Difficulty (Beginner / Intermediate / Advanced), and a live progress summary at the bottom
- **Top bar**: project search, sun/moon theme toggle (persisted), and "+ New Project" button
- **Stat cards** at the top with colored accent bars for each status
- **New project modal** with a random emoji generator
- **Light and dark mode** — both palettes fully designed, preference remembered across visits
- **Pre-loaded** with four example projects (LED Blink, Temperature Sensor, Traffic Light, Servo Motor)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19 + TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev        # starts on http://localhost:3000
```

To preview a production build:

```bash
npm run build
npm run preview
```

Or use the Netlify CLI for full platform emulation (edge functions, etc.):

```bash
netlify dev        # runs on http://localhost:8888
```
