# AGENTS.md

This document describes the architecture, conventions, and non-obvious decisions for the Arduino Project Tracker. Read it before making changes.

## Project Overview

A fully client-side single-page application for managing and documenting Arduino/embedded hardware projects. All data is persisted in `localStorage` — no backend, no Netlify Functions, no database.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19 + TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx      # Root layout: sets <html>, imports styles, renders children + scripts
    index.tsx       # Entire app — ArduinoTracker component and all sub-components
  styles.css        # Tailwind import + syntax-highlighting CSS classes (.code-keyword, etc.)
  router.tsx        # TanStack Router creation with scroll restoration
public/             # Static assets (favicon, logos)
README.md           # User-facing project description and run instructions
AGENTS.md           # This file — for AI agents and developers
```

## Key Architecture Decisions

### Single-file component structure
All logic (types, helpers, sub-components, main component) lives in `src/routes/index.tsx`. The app is intentionally small enough that splitting adds more overhead than value. If the file grows substantially, split into `src/components/` files.

### LocalStorage persistence
- Projects key: `'arduino-tracker-projects'` — JSON array of `Project` objects
- Theme key: `'arduino-tracker-theme'` — `"light"` or `"dark"`
- Seed data (four example projects) loads only when the storage key is absent on first visit

### Dark mode
Implemented via a `dark` boolean state prop-drilled to all sub-components. Conditional Tailwind strings (`dark ? 'bg-gray-800' : 'bg-white'`) are used throughout — **not** the `dark:` variant prefix. The `<html>` element never gets a `class="dark"` attribute.

### Syntax highlighting
A custom regex-based `highlightArduino(code)` function produces HTML with `<span class="code-*">` wrappers. CSS for these classes is in `styles.css`. The highlighted HTML renders in a read-only `<pre>` via `dangerouslySetInnerHTML`; the actual editable source is in a plain `<textarea>` below it. This avoids a heavy library dependency.

### Detail panel sizing
Uses `style={{ width: 'min(85vw, 1100px)' }}` inline for the default state, switching to `inset-0` Tailwind class when `expanded === true`. Intentionally inline to avoid arbitrary-value Tailwind classes.

## Data Model

```ts
interface Project {
  id: string            // timestamp + random base-36
  emoji: string
  name: string
  description: string
  status: 'Not Started' | 'In Progress' | 'Completed'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  createdAt: string     // YYYY-MM-DD
  documentation: string
  notes: string
  code: string          // Arduino C++ source text
  circuitImage?: string // base64 data URL from FileReader
}
```

## Routing

There is only one route (`/` → `src/routes/index.tsx`). TanStack Router generates the route tree automatically from the files in `src/routes/`.

## Development Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run preview  # Preview production build
netlify dev      # Netlify CLI dev server on port 8888
```

## Extending the App

- **New filter**: add a field to `Project`, update the sidebar, add a predicate to the `filtered` derivation
- **Richer code editor**: replace `<textarea>` + regex highlight with CodeMirror (keep the same `onSave` interface)
- **Cloud sync**: use the `netlify-database` or `netlify-blobs` skill to add server persistence without changing the data model
- **New route**: add a file in `src/routes/` following TanStack Router file-based routing conventions
