import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render, pages, getPage } from '../.prerender/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
const settings = JSON.parse(await readFile('.figma/make/site.json', 'utf8'));
const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : '';
const allowIndex = process.env.SEO_INDEXING === 'true' && settings.robots?.index !== false && !!siteUrl;
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const path of [...pages.map(page => page.path), '/404/']) {
  const page = getPage(path);
  const indexable = allowIndex && page.indexable;
  const canonical = siteUrl ? new URL(page.path, siteUrl).href : '';
  const metadata = [
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta name="robots" content="${indexable ? 'index,follow' : 'noindex,follow'}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="ar_SA" />',
    canonical ? `<link rel="canonical" href="${escape(canonical)}" /><meta property="og:url" content="${escape(canonical)}" />` : '',
  ].join('\n');
  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, metadata)
    .replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);
  const output = path === '/404/' ? 'dist/404.html' : join('dist', path, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}
const urls = allowIndex ? pages.filter(page => page.indexable).map(page =>
  `<url><loc>${escape(new URL(page.path, siteUrl).href)}</loc></url>`).join('') : '';
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${allowIndex ? `Sitemap: ${siteUrl}/sitemap.xml\n` : '# Indexing disabled in HTML until launch approval.\n'}`);
console.log(`Generated ${pages.length} pages and 404.html; indexing ${allowIndex ? 'enabled for approved pages' : 'disabled'}.`);
