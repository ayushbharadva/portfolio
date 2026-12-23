# Ayush Bharadva, AI Engineer

The code for [portfolio-ayushbharadva.vercel.app](https://portfolio-ayushbharadva.vercel.app). Next.js 15, React 19, Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev
```

Before pushing, run what CI runs:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Where things are

- `src/data/content.ts` holds all the copy: profile, AI traces, experience, projects and skills. Adding a project there creates its page, share image and sitemap entry. It also needs a figure and a plate in `src/components/figures`.
- `src/components/figures` has the working piece on each project page:
  - PatchPilot: the rule that marks old workarounds as stale.
  - ChessPal: one puzzle with its stored replies.
- `src/app/globals.css` has the colours for light and dark.
- `src/app/brand.tsx` draws the icons and share images.

## Deploy

Vercel builds and deploys it. It needs no settings or environment variables.

## Credits

Chess pieces by RhosGFX, CC0 1.0.
