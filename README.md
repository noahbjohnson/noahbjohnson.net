# Noah B Johnson personal site

Source for <https://noahbjohnson.net>: a personal site built with [React](https://react.dev), [Vite](https://vite.dev) and [Sweepframe](https://sweepframe.dev).

## Layout
- `src/routes.ts`: the list of pages; adding one here puts it in the navigation and the build
- `src/Header.tsx`: the top section every page shares, with the site links and the collapsible intro
- `src/pages/`: the pages themselves, with their text (`Home.tsx`, `About.tsx`)
- `src/App.tsx`: the shared top over the current page; its links swap only the bottom section
- `src/Frame.tsx`: the frames, built from Sweepframe's CSS classes; `About.tsx` also uses its tabs element, from `@sweepframe/react`
- `src/site.css`: page layout on top of Sweepframe's tokens
- `index.html`: head, SEO and link preview tags
- `scripts/prerender.mjs`: writes each rendered page and its head tags into the built HTML, so the content is there without JavaScript
- `public/`: static files (avatar, favicon, link preview image, project screenshots, `resume/resume.pdf`, and `404.html`, which sends old or unknown URLs back to the homepage)

## Develop
Requires Node 26 or later.

1. `npm ci`
2. `npm start` for a local dev server, or `npm run build` to build into `./dist` and `npm run preview` to serve that build

## Deploy
Cloudflare Workers Builds deploys the site as a static-assets Worker, configured in `wrangler.jsonc`. Its settings are:

- Build command: `npm run build`
- Deploy command, for `master`: `npx wrangler deploy`
- Preview command, for other branches: `npx wrangler preview`
- Node version: read from `.nvmrc`

Builds start on push, and only while the Cloudflare GitHub app has access to this repository.
