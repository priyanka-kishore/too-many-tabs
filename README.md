# Too Many Tabs

> *See what's actually open.*

A personal mental load tracker built for a brain with inattentive ADHD. The premise: you think about a lot of things — gym, job apps, side projects — but rarely follow through. This app externalizes that internal churn so patterns become visible. Seeing "gym — guilty — 0 actions taken — 3× this week" is the point.

---

## What it does

**Log a tab** — open a new tab for any thought on your mind. Pick a category, tag how it feels, rate how loud it is, add an optional description, and note whether you actually did anything about it. Tabs are editable after the fact.

**Active tabs view** — only shows what's genuinely on your mind right now. Drag tabs to reorder them, or drag one onto the "recently closed" divider to close it. Dismiss a tab with "✕ not anymore" when it's no longer occupying space.

**Tab report** — aggregate view across all tabs (active + closed). Stats, category breakdown, and auto-generated insights in plain language.

---

## Stack

- **Vite + React** (no TypeScript, no UI library)
- **localStorage** for persistence — tabs survive page refresh
- All styling is inline; warm dark amber and light themes, mobile-first at 520px max-width

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
```

---

## Project structure

```
src/
├── main.jsx
├── App.jsx                    # root layout, nav, header
├── constants.js               # shared data (emotions, categories, colors)
├── utils.js                   # timeAgo()
├── hooks/
│   └── useTabs.js             # localStorage persistence + state mutations
└── components/
    ├── ActiveTabCard.jsx
    ├── RecentlyClosedSection.jsx
    ├── TabReport.jsx
    ├── LogModal.jsx
    └── Tooltip.jsx
```

---

## What's not built yet

- Random notification system (configurable window, variable scheduling)
- Streak / uptime tracker with forgiveness mechanic
- Weekly Tab Report push notification
- Historical view and intensity trends over time
- React Native / mobile app
