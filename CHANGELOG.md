# Changelog

## [0.0.1] — 2026-04-05

### Added
- Vite + React project scaffolded from a single-file JSX prototype
- Components split into separate files: `ActiveTabCard`, `RecentlyClosedSection`, `TabReport`, `LogModal`
- Shared constants extracted to `constants.js` (emotions, categories, colors, action options, seed tabs)
- `useTabs` hook with `localStorage` persistence — tabs survive page refresh; first-time load seeds demo data
- `timeAgo` utility extracted to `utils.js`
- `.gitignore`, `index.html`, `vite.config.js`, `package.json`
