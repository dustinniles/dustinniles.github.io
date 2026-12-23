// Runs after `next build`. Next.js puts small inline scripts in each page, and a strict
// Content Security Policy blocks those unless it lists their hashes. This adds that
// policy to every exported page. GitHub Pages can't send custom headers, so it's a meta tag.
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = 'out';
const files = (await readdir(OUT, { recursive: true })).filter((f) => f.endsWith('.html'));
if (files.length === 0) throw new Error(`No HTML files found in ${OUT}/`);

for (const file of files) {
  const target = path.join(OUT, file);
  const html = await readFile(target, 'utf8');

  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }

  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    "style-src 'self'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    'form-action https://formspree.io',
  ].join('; ');

  const secured = html.replace(
    /<head>/,
    `<head><meta http-equiv="Content-Security-Policy" content="${policy}"/>`,
  );
  if (secured === html) throw new Error(`No <head> found in ${target}`);
  await writeFile(target, secured);
}

console.log(`Added a Content Security Policy to ${files.length} pages`);
