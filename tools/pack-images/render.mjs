// Renders every pack in data/medicines.json to public/packs/*.webp, and the home shelf.
// node render.mjs            all
// node render.mjs azithro    only ids containing "azithro"
// node render.mjs shelf      only the shelf
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from 'playwright'; import sharp from 'sharp';
const here = import.meta.dirname, root = path.join(here, '../..'), only = process.argv[2];
const list = JSON.parse(fs.readFileSync(path.join(root, 'data/medicines.json')));
const types = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const f = path.join(here, decodeURI(q.url)); if (!f.startsWith(here) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', types[path.extname(f)] ?? 'text/plain'); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage(); page.on('pageerror', (e) => console.error(e.message)); page.on('console', (m) => m.type() === 'error' && console.error(m.text()));
await page.goto(`http://127.0.0.1:${server.address().port}/page.html`); await page.waitForFunction(() => window.ready);
const buf = (u) => Buffer.from(u.split(',')[1], 'base64');
fs.mkdirSync(path.join(root, 'public/packs'), { recursive: true });
if (only !== 'shelf') for (const p of list.filter((p) => !only || p.id.includes(only))) {
  const u = await page.evaluate((p) => window.renderPack(p, 1000), p);
  await sharp(buf(u)).resize(800).webp({ quality: 84, alphaQuality: 90 }).toFile(path.join(root, `public/packs/${p.id}.webp`)); console.log(p.id);
}
if (!only || only === 'shelf') {
  const ids = ['cetirizine-10-mg','ambroxol-syrup-100-ml','vitamin-d3-60-000-iu','azithromycin-500-mg','nasal-saline-drops-10-ml','ors-powder-21-8-g','paracetamol-650-mg','antacid-liquid-170-ml','b-complex-forte','diclofenac-gel-30-g','insulin-glargine-100-iu-ml','antiseptic-liquid-100-ml','pantoprazole-40-mg','omeprazole-20-mg','telmisartan-40-mg'];
  const [u, total] = await page.evaluate(([l]) => window.renderShelf(l, 3200, 620, 124), [ids.map((i) => list.find((p) => p.id === i))]);
  console.log('shelf width', total); await sharp(buf(u)).extract({ left: 0, top: 240, width: 3200, height: 380 }).webp({ quality: 86 }).toFile(path.join(root, 'public/shelf.webp'));
}
await browser.close(); server.close();
