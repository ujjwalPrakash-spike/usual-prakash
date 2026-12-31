# usual_prakash

A personal website built with Next.js App Router, TypeScript, CSS, Framer Motion and Lenis.

## Run locally

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. Run `npm run build` before deploying.

## Pages

| Page | Route | Content |
| --- | --- | --- |
| Home | / | Changing six-topic visual feature, direct topic links, discovery ticket and featured finds |
| All entries | /posts | Search and filter all collections, posts, projects and websites |
| Writing | /notebook | Diary entries, essays, lists and short thoughts |
| Movies | /cinema | Movie posts and film websites |
| Racing | /garage | Racing posts and circuit websites |
| Software | /workbench | Projects, programming posts and useful websites |
| Art | /frames | Interactive artwork spotlight, credited art and photography, and image viewer |
| Links | /shelf | Searchable directory of external websites |
| About | /about | Personal introduction and Instagram |

## Add content

Edit `lib/content.ts`. The site automatically builds article routes, the searchable index and the relevant topic page.

- To write an entry, add an object to `notes` with a unique `slug`, `status` (draft or published), `topic` (Writing, Movies, Racing, or Software), `kind` (Essay, Fragment, or List), `title`, `intro`, `body` (array of paragraphs or list items), and `accent`.
- Use `published` only for real, finished posts. Existing three drafts are **public sample layout previews**, not private drafts. Do not put confidential text in them.
- Add a link to `resources`; category keys Look, Watch, Play, Make, Drive map to Art, Movies, Games, Software, Racing.
- Collections and projects are listed in `archiveEntries`, and galleries are assembled in `app/frames/page.tsx`.
- The ticket draws from the archive excluding sample drafts. It never redirects a visitor without their action.

Images are local in `public/images`; credits and licenses are in `public/image-credits.txt`. The Bricolage Grotesque and Fraunces variable fonts are bundled with their SIL Open Font Licenses. The palette uses blush, cream, burgundy, and powder blue, with distinct section colors. Lenis smooths wheel scrolling, touch remains native, and motion honors reduced-motion preferences.

The real profile avatar is not yet included. Replace the sample writing and add original photos, genuine reviews, and racing posts before submitting the site for awards. See DESIGN-RESEARCH.md for the earlier research and changes.

The homepage changes topic every six seconds while visible and idle. Hover or focus previews a topic; selecting the topic itself opens its page. Previous, next and pause/play controls are available, and automatic rotation is disabled for reduced-motion preferences. The sticky nav follows each route’s exact palette. The art spotlight supports next/previous and individual artwork selection.
