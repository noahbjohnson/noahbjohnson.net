# Noah B Johnson personal site

Source for <https://noahbjohnson.net>: a single-page resume built with [React](https://react.dev), [Vite](https://vite.dev) and [Sweepframe](https://sweepframe.dev).

## Layout
- `src/resume.ts`: summary, experience and skills content
- `src/App.tsx`: the page, including the intro, open source and education sections
- `src/site.css`: page layout on top of Sweepframe's tokens
- `index.html`: head, SEO and link preview tags
- `scripts/prerender.mjs`: writes the rendered page into the built HTML, so the content is there without JavaScript
- `public/`: static files (avatar, favicon, link preview image, `resume/resume.pdf`, CNAME, and `404.html`, which sends old or unknown URLs back to the homepage)

## Develop
Requires Node 22.12 or later.

1. `npm ci`
2. `npm start` for a local dev server, or `npm run build` to build into `./dist` and `npm run preview` to serve that build

## Deploy
`npm run deploy` builds the site and pushes `./dist` (dotfiles included, so `.nojekyll` ships) to the `master` branch of
[noahbjohnson.github.io](https://github.com/noahbjohnson/noahbjohnson.github.io), which GitHub Pages serves at noahbjohnson.net.

### Moving to Cloudflare Pages
Use `npm run build` as the build command and `dist` as the output directory; `.nvmrc` sets the Node version. After the
move, `public/CNAME`, `public/.nojekyll`, the `deploy` scripts and the `gh-pages` dependency can go.
