import fs from 'fs';
import path from 'path';

const SITE_URL = (process.env.SITE_URL || 'https://www.dubaicoworking.ae').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);
const pagesDir = path.resolve('src/pages');

const urls = new Map();
const add = (loc, priority) => urls.set(loc, priority);

add('/', '1.0');

// One URL per city folder in src/pages. Cards have no pages of their own.
for (const dir of fs.readdirSync(pagesDir, { withFileTypes: true }).filter((e) => e.isDirectory())) {
  add(`/coworking/${dir.name}`, '0.8');
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...urls].map(([loc, priority]) =>
    `  <url><loc>${SITE_URL}${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`),
  '</urlset>',
  '',
].join('\n');

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/sitemap.xml', xml);
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.size} URLs for ${SITE_URL}`);
