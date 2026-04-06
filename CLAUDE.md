# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

No test runner or linter is configured.

## Architecture

**Too Many Tabs** is a single-page React app (Vite, no TypeScript, no UI library). All styling is inline — no CSS files or CSS-in-JS library.

### State

All tab data lives in `useTabs` (`src/hooks/useTabs.js`), which wraps a single `tabs` array in `useState` and syncs it to `localStorage` under `tmt-tabs`. The array holds both active and closed tabs; active vs. closed is determined by the `active` boolean field. Mutations: `handleSave`, `handleDeactivate`, `handleReactivate`, `handleUpdate`, `handleReorder`, `handleDelete`.

Drag-and-drop reorder state (`dragId`, `dragOverId`) lives in `App.jsx` since it coordinates between cards and the drop zones.

### Theme

`ThemeContext` (`src/context/ThemeContext.jsx`) resolves dark/light/system to a token object (`theme`) from `src/themes.js`. Every component calls `useTheme()` and styles itself using `t.bg`, `t.accent`, etc. Theme preference is persisted to `localStorage` under `tmt-theme`.

### Component responsibilities

- `App.jsx` — root layout, sticky header, nav, drag state, modal orchestration
- `LogModal.jsx` — bottom-sheet modal for both creating and editing tabs; handles duplicate-thought validation
- `ActiveTabCard.jsx` — single active tab card with left-side drag handle (`draggable` is on the handle element, not the card wrapper; `setDragImage` makes the whole card appear as the drag ghost)
- `RecentlyClosedSection.jsx` — collapsible closed tabs list; also acts as a drag-drop zone for closing active tabs
- `TabReport.jsx` — aggregate stats and auto-generated insights
- `Tooltip.jsx` — lightweight themed tooltip with 120ms show delay and arrow

### Data model

Each tab: `{ id, thought, description?, category, emotion, emotionLabel, intensity (1–5), actionTaken ("yep"|"kinda"|"nope"), active, timestamp, closedAt }`.

### Design conventions

- Warm dark amber palette: background `#0f0d0a`, accent `#f59e0b`
- Georgia (serif) for thought/human content; monospace for all system/data/label text
- Mobile-first, `maxWidth: 520px` centered
- Microcopy tone: warm, self-aware, non-clinical ("not anymore", "pin this tab", "enjoy it while it lasts")
