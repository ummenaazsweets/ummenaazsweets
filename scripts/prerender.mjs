import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const html = fs.readFileSync(templatePath, 'utf-8');

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render('/');

  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const prerenderedHtml = html.replace(marker, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(templatePath, prerenderedHtml, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log('Prerendered dist/index.html successfully.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
