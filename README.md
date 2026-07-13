# Hansikaa Aggarwal — Portfolio

A clean, minimal portfolio built with Next.js 15, TypeScript, and Tailwind CSS v4.

## Before you deploy

1. **Update your links** in `lib/data.ts` — the `contact` object has placeholder
   `#` links for LinkedIn and GitHub. Swap in your real profile URLs.
2. **Add a photo (optional)** — drop an image into `public/` and reference it
   in `app/page.tsx` if you'd like a headshot in the hero.
3. **Colors, fonts, copy** all live in `app/globals.css` (design tokens) and
   `lib/data.ts` (content) — edit either without touching component logic.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

The easiest option is [Vercel](https://vercel.com/new) — connect this folder
as a GitHub repo and it deploys automatically on every push, free for
personal sites. Netlify works too.

## Structure

- `app/page.tsx` — the whole page, section by section
- `lib/data.ts` — all resume content (experience, projects, skills, etc.)
- `components/` — Nav, SectionHeading, and the hero's network graphic
- `app/globals.css` — color palette and font stack
