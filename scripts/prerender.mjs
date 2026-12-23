// Writes each page's rendered HTML into dist, so the content is there without JavaScript.
// index.html is the template: it holds the home page's title, description and URL, which
// are swapped for each page's own.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { render, routes } from '../dist-ssr/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const [home] = routes;
const url = (path) => `"https://noahbjohnson.net${path}"`;

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, from, to) {
  if (!html.includes(from)) throw new Error(`index.html does not contain: ${from}`);
  return html.replaceAll(from, () => to);
}

for (const route of routes) {
  let html = swap(template, escape(home.title), escape(route.title));
  html = swap(html, escape(home.description), escape(route.description));
  html = swap(html, url(home.path), url(route.path));
  html = swap(html, '<!--app-html-->', render(route));

  const folder = new URL(`.${route.path}`, dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html);
}

await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
