# GrammarMaster 700 — Advanced English Grammar (Spot the Error Practice Platform)

A production-ready React + Vite + Tailwind CSS practice and concept-mastery platform built exclusively from all **700 Spot the Error questions** extracted from the uploaded Pinnacle SSC English 8th Edition PDF (Pages 01–62).

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build for Production & Deploy on Netlify

```bash
npm run build
```

Both `netlify.toml` and `public/_redirects` (`/* /index.html 200`) are pre-configured so all React Router routes (`/`, `/practice`, `/practice/:id`, `/learn`, `/test`, `/revision`, `/concepts`, `/concepts/:topic`, `/analytics`, `/settings`) work cleanly on Netlify without 404 errors.

## Key Features
- **Complete 700-Question JSON Database** (`src/data/questions.json`) with stable IDs (1–700), exam tags, topic/subtopic classification, option-by-option analysis (A, B, C, D), rule formulas, SSC traps, memory tricks, related question links, and 12 professor-verified book discrepancy alerts.
- **Always-On Grammar Explanations**: Concept breakdown, option analysis, and sentence correction are shown after every submission — whether right or wrong.
- **Learn Mode, Timed Test Mode, Smart Revision Engine, 17-Topic Grammar Library, Recharts Analytics, Confidence Tracking, Personal Notes, Daily 10-Question Challenge, Keyboard Shortcuts, and Light/Dark Mode.**
