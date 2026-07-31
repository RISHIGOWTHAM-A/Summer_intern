# AgeWise — Smart Age Calculator

[![Netlify Status](https://api.netlify.com/api/v1/badges/78cb4b11-d6c7-4537-91a6-24e7f8d73467/deploy-status)](https://app.netlify.com/projects/agewise-cal/deploys)

A polished, portfolio-ready age calculator built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion — wrapped in a cosmic dark aesthetic.

## Features

- **Smart age calculator** — exact years/months/days plus total days, weeks, months, and hours, all animated on load
- **Life Orbit** — a signature orbital visualization of your life stages (infancy → senior years) with a glowing "you are here" marker
- **Birthday countdown** — live countdown to your next birthday, down to the second
- **Statistics dashboard** — bar chart of years lived per life stage, sleep/awake breakdown, and fun estimated facts (heartbeats, breaths, full moons witnessed, etc.)
- **Zodiac & fun facts** — Western zodiac with traits, Chinese zodiac, generation (Gen Z, Millennial, etc.), day of week born
- **General wellness guidance** — age-appropriate public health guidance (not personalized medical advice)
- **History** — save and revisit past calculations, stored locally in your browser (localStorage) — nothing leaves your device
- **Share & export** — copy a summary, use native share sheet, or export your results as a PNG image
- **Dark / light mode**, fully responsive, respects `prefers-reduced-motion`

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Build for production

```bash
pnpm build
pnpm start
```

## Deploy

Ready to deploy as-is on Vercel or Netlify — no environment variables or backend required.

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Recharts · next-themes · lucide-react · html-to-image

## Notes

- All calculations run entirely client-side; no data is sent anywhere.
- The original project brief mentioned a Java Spring Boot backend — this build stays frontend-only (matching a Next.js/Node stack) since there's no server-side data to persist beyond what localStorage already handles. If you want a real backend (e.g. for cross-device history sync), that would be a separate add-on.
