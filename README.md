# LorvexAI website (lorvexai.com)

Next.js (static export) site served from Cloudflare Workers, with a `/api/ask` worker for the archive Q&A.

## Develop
- `npm install`
- `npm run dev`
- `npm run build` (builds the search index first, then exports to `out/`)

## Deploy
Pushes to `main` build and deploy. Worker config is in `wrangler.jsonc`; the worker is `worker/index.js`.

## Structure
- `app/` pages (home, blog, blueprints, books, newsletter, about, ask, contact, legal)
- `components/` shared UI
- `blog/` Markdown articles
- `utils/` blog helpers and `site.ts` (newsletter and book links)
- `public/` static assets, sitemap, `_redirects`

## Feeds
- `/rss.xml`: articles and newsletter issues, as summaries
- `/newsletter/rss.xml`: newsletter issues with full text (Substack's importer accepts an RSS feed)

## Author photo
Add a square photo at `public/about/portrait.jpg` and it appears on the About and book pages.

## Newsletter signup
Set `NEWSLETTER_URL` in `utils/site.ts` once the newsletter platform is chosen.
