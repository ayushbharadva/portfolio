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

- `src/data/content.ts` holds all the copy: profile, experience, projects and skills. Adding a project there creates its page, share image and sitemap entry. It also needs a working piece in `src/components/figures` and a walkthrough picture in `src/components/stories`.
- `src/components/figures` has the working piece on each project page:
  - pwork: the checks on the model's email, and an approval that counts for one exact text.
  - PatchPilot: the rule that marks old workarounds as stale.
  - ChessPal: one puzzle with its stored replies, and a phone that plays the first three lessons.
- `src/components/stories` has the scroll walkthroughs on the front page.
- `src/lib/commands.ts` turns what a visitor types in the opening into an action on the page. It is a small set of rules, not a language model.
- `src/app/globals.css` has the colours. One set for light and one for dark.
- `src/app/brand.tsx` draws the icons and share images.

## Deploy

Vercel builds and deploys it. It needs no settings or environment variables.

## Credits

Type: Instrument Sans by Rodrigo Fuenzalida, SIL Open Font License. Chess pieces by RhosGFX, CC0 1.0.
