# Noah B Johnson personal site

Source for <https://noahbjohnson.net>: a single-page resume built with [React](https://react.dev), [Vite](https://vite.dev) and [Sweepframe](https://sweepframe.dev).

## Layout
- `src/resume.ts`: summary, experience and skills content
- `src/App.tsx`: the page, including the intro, open source and education sections
- `src/site.css`: page layout on top of Sweepframe's tokens
- `index.html`: head, SEO and link preview tags
- `scripts/prerender.mjs`: writes the rendered page into the built HTML, so the content is there without JavaScript
- `public/`: static files (avatar, favicon, link preview image, `resume/resume.pdf`, and `404.html`, which sends old or unknown URLs back to the homepage)

## Develop
Requires Node 22.12 or later.

1. `npm ci`
2. `npm start` for a local dev server, or `npm run build` to build into `./dist` and `npm run preview` to serve that build

## Deploy
Cloudflare Workers Builds deploys the site as a static-assets Worker, configured in `wrangler.jsonc`. Its settings are:

- Build command: `npm run build`
- Deploy command, for `master`: `npx wrangler deploy`
- Preview command, for other branches: `npx wrangler preview`
- Node version: read from `.nvmrc`
