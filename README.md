# usual_prakash — a little room for everything

A multi-page personal creative website built on Next.js App Router, TypeScript, CSS, Framer Motion and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Run `npm run typecheck` and `npm run build` before release.

## Rooms

- `/` — an interactive visual room and clear directory
- `/notebook` — notes and individual article routes
- `/shelf` — external web discoveries, filterable by interest
- `/frames` — credited visual collection and keyboard-accessible photo viewer
- `/cinema` — cinema
- `/garage` — motoring and racing
- `/workbench` — software projects
- `/about` — personal introduction

Content is organized in `lib/content.ts`. Images are local in `public/images`, and provenance and license links are in `public/image-credits.txt`. Bricolage Grotesque and Fraunces variable fonts are bundled with SIL Open Font Licenses. Motion respects reduced-motion preferences; Lenis smooths wheel scrolling while touch stays native. Color palette basis: Color Hunt's pastel pink collection.

The notebook includes explicitly labelled sample editorial drafts, not authentic personal diary entries. Replace with Ujjwal's own writing before launch. The supplied profile avatar has not yet been added because the standalone original asset was unavailable. The site is ready to deploy to a standard Next.js host after real-browser QA.
