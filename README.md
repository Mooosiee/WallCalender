# Wall Calendar — Interactive React Component

A polished, interactive wall calendar component built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

---

## Features

- **Wall calendar aesthetic** — spiral rings, hero photo per month, Playfair Display typography
- **Animated month transitions** — hero image and date grid slide in/out with Framer Motion
- **Day range selector** — click start → click end, with visual fill between dates
- **Holiday markers** — small dot on key dates (New Year's, Halloween, Christmas, etc.)
- **Integrated notes** — notes auto-switch context: month notes → day notes → range notes
- **localStorage persistence** — notes survive page refresh
- **Accent color per month** — each month has a unique highlight color
- **Fully responsive** — stacks vertically on mobile, side-by-side on desktop
- **Dark mode ready** — CSS variables auto-adapt

---

## Project Structure

```
wall-calendar/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx              # React entry point
    ├── App.tsx               # Root app
    ├── index.css             # Global styles + CSS variables
    ├── utils/
    │   └── calendarUtils.ts  # All constants, types, pure helper functions
    ├── hooks/
    │   └── useCalendar.ts    # All calendar state + localStorage logic
    └── components/
        ├── WallCalendar.tsx  # Root calendar component (layout)
        ├── SpiralRings.tsx   # Decorative spiral rings at the top
        ├── HeroPanel.tsx     # Animated hero image + month/year label
        ├── CalendarGrid.tsx  # Weekday headers + animated day grid
        ├── DayCell.tsx       # Individual day button with all visual states
        ├── RangeLabel.tsx    # Animated range summary below the grid
        └── NotesPanel.tsx    # Notes section with CRUD + context switching
```

---

## Setup Instructions

### Prerequisites

Make sure you have **Node.js 18+** installed. Check with:
```bash
node -v
```

### Step 1 — Install dependencies

```bash
npm install
```

This installs React, Vite, TypeScript, Tailwind CSS, and Framer Motion.

### Step 2 — Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Step 3 — Build for production

```bash
npm run build
```

Output goes to the `dist/` folder. Preview it locally with:
```bash
npm run preview
```

---

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. Vercel auto-detects Vite — just click **Deploy**
4. Done. Live URL in ~60 seconds.

## Deploy to Netlify

1. Run `npm run build`
2. Drag and drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)

## Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Add to `vite.config.ts`:
```ts
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```

Then run:
```bash
npm run deploy
```

---

## How It Works

### Date Selection
- **Click once** → sets the start date (blue pill)
- **Click again** → sets the end date, fills the range with a tinted highlight
- **Click the start date again** → clears the selection

### Notes System
The notes section is context-aware:
- **No selection** → shows notes for the current month
- **Single date selected** → shows notes for that specific day
- **Range selected** → shows notes for that exact range
- All notes are keyed separately and persisted to `localStorage`

### Adding Your Own Hero Images
Edit `src/utils/calendarUtils.ts` → `HERO_IMAGES` array. Replace any URL with your own image (must be publicly accessible). The array is indexed 0–11 (January–December).

### Changing Accent Colors
Edit the `ACCENT_COLORS` array in `src/utils/calendarUtils.ts`. One hex color per month.

### Adding Holidays
Edit the `HOLIDAYS` object in `src/utils/calendarUtils.ts`:
```ts
'month_index-day': 'Holiday Name'
// e.g. '7-15': "My Country's Day"
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| TypeScript | Type safety |
| Vite | Build tool / dev server |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations (hero slide, grid transition, note rows) |
| localStorage | Client-side notes persistence (no backend needed) |

---

## Responsive Behaviour

| Breakpoint | Layout |
|---|---|
| Mobile (< 768px) | Hero stacked above grid, notes below |
| Desktop (≥ 768px) | Hero on left (42%), grid + notes on right (58%) |

The `md:flex-row` Tailwind class on the body div controls this switch.
