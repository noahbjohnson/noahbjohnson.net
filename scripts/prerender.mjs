// Writes the rendered page into dist/index.html, so the content is there without JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const page = new URL('../dist/index.html', import.meta.url);
const marker = '<!--app-html-->';
const template = await readFile(page, 'utf8');
if (!template.includes(marker)) throw new Error(`dist/index.html has no ${marker} marker`);

await writeFile(page, template.replace(marker, () => render()));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
