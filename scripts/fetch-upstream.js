// Downloads the upstream release notes listed in each app's `upstream:` field into one
// Markdown file per app, so maintainers can review new releases without leaving the repo.
// Usage: node scripts/fetch-upstream.js <out-dir>   (GITHUB_TOKEN raises the API rate limit)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAll } from '../src/db.js';

const MAX_PAGE = 200_000;

export function githubRepo(url) {
  const m = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/.exec(url);
  return m && `${m[1]}/${m[2]}`;
}

export function parseCandidates(text) {
  return text.split('\n')
    .map(l => l.trim().split(/\s+/))
    .filter(([id]) => /^[a-z0-9-]+$/.test(id ?? ''))
    .map(([id, ...urls]) => ({ id, name: id, upstream: urls.filter(u => u.startsWith('https://')) }));
}

export function htmlToText(html) {
  return html
    .replace(/<(script|style|nav|header|footer|svg)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/(p|div|li|h\d|tr|pre|section|article)>|<br\s*\/?>/gi, '\n')
    .replace(/<h(\d)[^>]*>/gi, (_, n) => '\n' + '#'.repeat(Number(n) + 1) + ' ')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function get(url, headers = {}) {
  const res = await fetch(url, { headers: { 'user-agent': 'canupgrade-upstream', ...headers } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res;
}

async function githubReleases(repo) {
  const headers = { accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const releases = await (await get(`https://api.github.com/repos/${repo}/releases?per_page=30`, headers)).json();
  return releases
    .filter(r => !r.draft)
    .map(r => `### ${r.tag_name}${r.prerelease ? ' (pre-release)' : ''} - ${r.published_at?.slice(0, 10)}\nSource: ${r.html_url}\n\n${(r.body ?? '').trim()}`)
    .join('\n\n');
}

async function page(url) {
  const res = await get(url);
  const body = await res.text();
  const text = /html/.test(res.headers.get('content-type') ?? '') ? htmlToText(body) : body;
  return `Source: ${url}\n\n${text.slice(0, MAX_PAGE)}`;
}

export async function fetchApp(app) {
  const parts = [`# ${app.name} upstream notes\n\nFetched ${new Date().toISOString()}. Cite the Source URL of the section you used, never this file.`];
  for (const url of app.upstream ?? []) {
    const repo = githubRepo(url);
    try {
      parts.push(`## ${url}\n\n${repo ? await githubReleases(repo) : await page(url)}`);
    } catch (e) {
      parts.push(`## ${url}\n\nFetch failed: ${e.message}`);
      console.error(`${app.id}: ${url}: ${e.message}`);
    }
  }
  return parts.join('\n\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] ?? 'upstream';
  mkdirSync(out, { recursive: true });
  const { apps, errors } = loadAll();
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  for (const app of Object.values(apps)) {
    if (!app.upstream?.length) { console.error(`${app.id}: no upstream URLs`); continue; }
    writeFileSync(join(out, `${app.id}.md`), await fetchApp(app));
    console.log(`${app.id}: ok`);
  }
  // Apps queued for review but not in data/ yet.
  const candidates = existsSync('upstream-candidates.txt') ? parseCandidates(readFileSync('upstream-candidates.txt', 'utf8')) : [];
  if (candidates.length) mkdirSync(join(out, 'candidates'), { recursive: true });
  for (const c of candidates) {
    writeFileSync(join(out, 'candidates', `${c.id}.md`), await fetchApp(c));
    console.log(`candidate ${c.id}: ok`);
  }
}
