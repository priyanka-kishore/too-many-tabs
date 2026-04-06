# Too Many Tabs — Project Brief

## Overview

**Too Many Tabs** is a personal mental load tracker built for a user with inattentive ADHD. The core insight: the user thinks about a lot of things (gym, job apps, building apps) but rarely follows through, and wants to *see* where their mental energy actually goes — and whether it ever turns into action.

This is a **personal insight tool**, not a social or multi-user product.

---

## The Problem It Solves

The user spends significant mental energy thinking, planning, and wishing — but not doing. The app externalizes that internal churn so patterns become visible and confronting. Seeing "gym — guilty — 0 actions taken — 3x this week" is the point. The data should feel like a mirror, not a journal.

---

## Branding & Tone

- **App name:** Too Many Tabs
- **Tagline:** *"See what's actually open."*
- **Voice:** Warm, funny, self-aware, non-clinical. Never cold or productivity-bro.
- **Framing:** The brain as a browser. Thoughts are tabs. Mental energy is CPU load. The app doesn't pathologize ADHD — it reframes it as a hardware spec.
- **Microcopy examples:**
  - Empty state: *"No tabs open. Enjoy it while it lasts."*
  - Notification: *"Hey — what tab is your brain on right now?"*
  - Insight: *"X% of your tabs are just sitting there. Idling. Living rent-free."*
  - Log prompt: *"what's your brain on right now?"*
  - Dismiss button: *"✕ not anymore"*
  - Reopen button: *"↑ reopen"*
  - Closed section note: *"these aren't affecting your active data ✓"*

---

## Visual Design

- **Theme:** Dark mode only. Warm dark amber palette (`#0f0d0a` background), not cold blue/grey
- **Accent color:** Amber (`#f59e0b`) for primary actions
- **Typography:** Georgia (serif) for human/thought content, monospace for all system/data/label text
- **Aesthetic:** Personal OS feel — warm terminal, not hospital dashboard
- **Category colors:**
  - Health: `#f97316`
  - Career: `#8b5cf6`
  - Finance: `#10b981`
  - Creative: `#ec4899`
  - Social: `#3b82f6`
  - Personal: `#f59e0b`
- **Layout:** Mobile-first, max-width 520px centered, works on desktop too
- **Tab bar visual** in the header: live mini bar chart of colored tab stubs reflecting active mental load

---

## Data Model

Each tab (logged thought) contains:

| Field | Type | Notes |
|---|---|---|
| `id` | number | timestamp-based |
| `thought` | string | max 80 chars, free text |
| `category` | string | Health, Career, Finance, Creative, Social, Personal |
| `emotion` | string (emoji) | see emotion options below |
| `emotionLabel` | string | text label for the emotion |
| `intensity` | number 1–5 | "how loud is this tab?" |
| `actionTaken` | string | `"yep"` / `"kinda"` / `"nope"` |
| `active` | boolean | currently on the user's mind or not |
| `timestamp` | number | when the tab was opened |
| `closedAt` | number or null | when the tab was deactivated |

### Emotion Options
`dreading`, `guilty`, `excited`, `anxious`, `hopeful`, `meh`, `motivated`, `overwhelmed`

### Action Options
- `✅ Yep, did it` → `"yep"`
- `🌀 Kinda sorta` → `"kinda"`
- `💤 Just thinking` → `"nope"`

---

## Core Features

### 1. Log Entry ("open a new tab")
- Bottom sheet modal triggered by a floating **"＋ new tab"** amber button
- Fields: free-text thought → category pill → emotion grid → intensity slider → action taken
- Save button stays locked until all fields are filled
- Microcopy: *"pin this tab"* on the save button
- Must be completable in under 10 seconds — low friction is essential

### 2. Active Tabs View
- Only shows currently active tabs (thoughts currently on the user's mind)
- Each card shows: category badge (color-coded), time ago, thought text, emotion, intensity dots, action status
- **"✕ not anymore"** button deactivates the tab (moves it to recently closed)
- Deactivating does NOT delete — it timestamps `closedAt` and sets `active: false`
- Active tab bar in the header reflects current open tabs visually

### 3. Recently Closed Section
- Lives at the **bottom** of the active tabs view, collapsed by default
- Revealed by tapping a subtle divider: *"recently closed · N ▼"*
- Shows dimmed cards with thought, emotion, and "closed X ago"
- **"↑ reopen"** button reactivates a tab
- Design rationale: hidden by default so closed tabs don't contaminate the user's perception of what's currently active — the whole point is an unbiased snapshot of right now
- Reassurance text when expanded: *"these aren't affecting your active data ✓"*

### 4. Tab Report
- Aggregate view across ALL tabs (active + closed) — full historical data
- Stats: total tabs, actually did, just vibing
- Active vs closed progress bar
- Category breakdown bar chart
- Auto-generated insight callouts (warm, direct tone):
  - Top category: *"Your brain keeps circling back to [X]. It's clearly not done with that one."*
  - Top emotion: *"[emotion] is your most common tab status. Worth sitting with."*
  - High idle rate: *"X% of your tabs never turned into action. That's not failure — that's data."*
  - Follow-through: *"You actually followed through on N things. Don't skip past that."*

---

## UX Principles

- **Low friction above all else.** If logging takes more than 10 seconds, the user will stop doing it.
- **Active view = uncontaminated signal.** Only what's genuinely on the user's mind right now. No prompts, no suggestions from closed tabs.
- **Data is confrontational but kind.** The insights should feel honest and a little uncomfortable, but never shaming.
- **ADHD-aware engagement mechanics:**
  - Random notification windows (not fixed times) — variable reward scheduling keeps it surprising
  - Streaks should be forgiving — track best streak, not only current; add streak freeze mechanic
  - Alternative: milestone badges ("you've logged 50 tabs") rather than streaks, to avoid the ADHD abandonment spiral when a streak breaks
  - Weekly "Tab Report" auto-generated summary as the main reward loop

---

## In-App Language Map

| Concept | Language used |
|---|---|
| Log a thought | Open a new tab |
| Current thoughts | Open tabs |
| Deactivate | Not anymore |
| Reactivate | Reopen |
| Emotion tag | Tab status |
| Intensity | How loud is this tab? |
| Action taken | Did you actually do anything about it? |
| Weekly summary | Tab report |
| Category | Thread |
| Notification | System ping |

---

## What's Built (Prototype State)

A working React prototype (`too-many-tabs.jsx`) exists with:
- Full log entry modal
- Active tab cards with deactivation
- Recently closed collapsed section with reactivation
- Tab report with stats, category breakdown, and auto-insights
- Animations, mobile-responsive layout, full design system

---

## What's Not Built Yet (Next Steps)

- [ ] **Persistent storage** — tabs don't survive page refresh yet (use localStorage or a backend)
- [ ] **Random notification system** — configurable window (e.g. 9am–9pm), random ping within it
- [ ] **Streak / uptime tracker** — with forgiveness (freeze mechanic or best-streak display)
- [ ] **Weekly Tab Report** — auto-generated, delivered as a push notification or in-app
- [ ] **Historical view** — past weeks' data, trends over time
- [ ] **Intensity trends** — track which tabs get louder or quieter over time
- [ ] **Authentication** — if moving to mobile/multi-device
- [ ] **React Native / mobile app** — current prototype is web only
