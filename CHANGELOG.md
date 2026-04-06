# Changelog

## [0.0.3] — 2026-04-06

### Added
- **Editable tabs** — edit button (bottom-right of each card) opens `LogModal` pre-filled with existing data; saves via `handleUpdate`
- **Duplicate prevention** — saving a tab with an existing thought (case-insensitive) is blocked with an inline error in the modal
- **Description field** — optional free-text textarea in `LogModal`; shown in italics on the card if populated
- **Drag-to-reorder** — left-side grip handle (`⠿`) on each active tab card; `draggable` is on the handle element with `setDragImage` so the full card appears as the drag ghost; drop target shows an amber top border
- **Drag active → recently closed** — dragging an active tab onto the "recently closed" divider deactivates it; divider transforms into a dashed drop zone with live feedback
- **Delete closed tabs** — "✕ delete" button on each recently closed row; hover turns red; permanently removes the tab
- **Custom `Tooltip` component** — themed tooltip (amber/dark palette, monospace, arrow) with 120ms show delay, replaces native `title` attributes on the intensity dots and header tab-bar visual
- **CLAUDE.md** — repository guidance for Claude Code

### Changed
- `ActiveTabCard` restructured to horizontal flex layout: left handle strip + content area
- Edit button moved to absolute bottom-right of card, reduced to minimal size

## [0.0.2] — 2026-04-06

### Added
- Dark / Light / System theme toggle in the header nav bar
- `ThemeContext` providing a resolved `theme` token object to all components
- `themes.js` with full warm color palettes for both dark (amber-black) and light (warm off-white) modes
- Theme preference persisted to `localStorage` under `tmt-theme`
- System mode listens to `prefers-color-scheme` changes in real time

## [0.0.1] — 2026-04-05

### Added
- Vite + React project scaffolded from a single-file JSX prototype
- Components split into separate files: `ActiveTabCard`, `RecentlyClosedSection`, `TabReport`, `LogModal`
- Shared constants extracted to `constants.js` (emotions, categories, colors, action options, seed tabs)
- `useTabs` hook with `localStorage` persistence — tabs survive page refresh; first-time load seeds demo data
- `timeAgo` utility extracted to `utils.js`
- `.gitignore`, `index.html`, `vite.config.js`, `package.json`
