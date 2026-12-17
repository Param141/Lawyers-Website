// Local check: serves _site/ under /Lawyers-Website/, the way GitHub Pages will.
// Usage: node scripts/serve-subpath.mjs  ->  http://localhost:5180/Lawyers-Website/
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '_site');
const PREFIX = '/Lawyers-Website';
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png',
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (!url.pathname.startsWith(PREFIX)) { res.writeHead(404).end('Not under /Lawyers-Website/'); return; }
  let file = normalize(join(ROOT, decodeURIComponent(url.pathname.slice(PREFIX.length))));
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(5180, () => console.log('http://localhost:5180/Lawyers-Website/'));
