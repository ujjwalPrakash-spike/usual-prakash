# usual_prakash

A personal website built on Next.js, TypeScript, Framer Motion and Lenis. The CMS branch adds a private, single-author studio without changing the public site's creative identity.

## Run and set up the CMS

Requires Node.js 22.13 or later (Node 24 recommended); SQLite is built in. From the project:

```bash
npm ci
npm run cms:setup
npm run dev
```

Open http://localhost:3000/admin and enter the generated password. The setup command shows it **once** and writes only its salted scrypt hash to the gitignored `.env.local`. Store it safely. There is no default password. If forgotten, run `npm run cms:setup -- --reset` and restart Next.js; previous login sessions become invalid.

The public website is at http://localhost:3000. To use a different origin use `npm run cms:setup -- --origin https://your-domain.example` during setup (or `--reset` to reconfigure). Use the exact configured origin when signing in; HTTP is accepted only for local loopback addresses. For real deployment use HTTPS.

## Studio workflow

1. Create an entry at `/admin`.
2. Pick a topic (Writing, Movies, Racing, Software, Art, Links) and format (Diary, Essay, Note, List, Review, Watchlist, Project, Photo story, Link).
3. Write a title, summary and structured blocks: paragraphs, headings, quotes, lists, links or photos. Upload a cover or inline image and supply an accessible description/optional credit.
4. Preview the public article layout, then save a private draft or publish.
5. After publishing, the entry appears on the homepage, in its topic and searchable archive. Link-format posts redirect from the archive to their external website.
6. Edit, unpublish or delete from your studio. Editing a published entry preserves its URL; unpublishing removes its public route and private image access.

The editor uses content blocks, not arbitrary HTML. JPEG, PNG and WebP uploads are limited to 8 MB and 32 megapixels, resized and re-encoded as WebP without original metadata. Images are not stored in `public/`. Unused uploads remain in the database for now; deleting a post removes public access but does not immediately erase the image from storage. Backups retain older content, so protect them.

## Data storage and backups

By default, the content, media, login sessions and login throttle live in the gitignored `.cms-data/content.sqlite`. The database is not committed. Use a dedicated persistent private directory outside `public/` and outside tracked source files for deployment, for example:

```bash
CMS_DATA_DIR=/srv/usual-prakash-data npm run start
```

For the production server set `CMS_ORIGIN` and `CMS_ADMIN_PASSWORD_HASH` via a private environment file/secret store, and persist the same data directory across restarts. Use a single self-hosted Node server with persistent disk. This version is **not suitable for ephemeral/serverless filesystems** (including a default Vercel filesystem). A managed database/blob storage adapter would be required there.

Run a consistent online backup:

```bash
npm run cms:backup
```

This writes a timestamped SQLite backup under `.cms-data/backups` (or your configured data directory). Copy it to a separate secure location. Keep backups private: they include drafts, images and hashed session records. Use the same environment when backing up custom storage. To restore, stop the server, move the existing database and any `content.sqlite-wal` / `content.sqlite-shm` companions to a safe backup location, copy the chosen backup as `content.sqlite`, restrict file permissions, and restart. Reset the CMS password after a restore to invalidate old sessions.

## Security controls and deployment

- Salted scrypt password hash, random server-side session tokens (only token digests stored), expiry and logout; HttpOnly, SameSite=Strict cookies, Secure on HTTPS.
- Exact origin checks for mutations; authentication on save, delete and upload; an atomic login-attempt throttle (10 attempts per 10 minutes; a public attacker could trigger a temporary global lockout).
- All user text is rendered as escaped React text and external links limited to valid HTTP/HTTPS URLs.
- Drafts and unreferenced images are excluded from public routes and archive; media and admin responses are not cached.
- Use HTTPS and reverse-proxy request/body/rate limits, restrict admin access via VPN or firewall if appropriate, and maintain OS/dependency updates. This is a single-user CMS, not an externally audited security product.

## Public pages

| Page | Route |
| --- | --- |
| Home | / |
| All entries | /posts |
| Writing | /notebook |
| Movies | /cinema |
| Racing | /garage |
| Software | /workbench |
| Art | /frames |
| Links | /shelf |
| About | /about |
| Published article | /entry/[slug] |
| Private studio | /admin |

Existing curated links and artwork remain in `lib/content.ts`. Credits and source licenses are in `public/image-credits.txt` and `public/fonts`. The sample draft articles from the pre-CMS version are no longer published. The original avatar has not been transferred into the project.

Run `npm run build` before deploying. Run `npm run cms:test` after the build for a reproducible integration suite using an isolated temporary database. The homepage rotates while visible and idle; pause/next/previous and reduced-motion behavior remain available. The CMS never modifies the public site's rotation, typography or navigation settings.
