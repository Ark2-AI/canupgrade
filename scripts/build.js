// Builds the static site into public/: HTML pages readable without JavaScript
// (most AI crawlers do not run it), a JSON API, llms.txt files, robots.txt and a sitemap.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { loadAll } from '../src/db.js';

const ROOT = new URL('../', import.meta.url);
const TAGLINE = 'Breaking changes and required intermediate versions for self-hosted apps, each linked to the release note it comes from.';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Inline `code` from the YAML sentences, applied after escaping.
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const jsonLd = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export function build(out = new URL('public/', ROOT), siteUrl = process.env.SITE_URL ?? '') {
  const { apps, errors } = loadAll();
  if (errors.length) throw new Error(`invalid data:\n${errors.join('\n')}`);

  const base = siteUrl ? siteUrl.replace(/\/?$/, '/') : '';
  const abs = path => (base ? new URL(path, base).href : path);
  const write = (path, content) => writeFileSync(new URL(path, out), content);
  const list = Object.values(apps).sort((a, b) => a.name.localeCompare(b.name));

  rmSync(out, { recursive: true, force: true });
  cpSync(new URL('site/', ROOT), out, { recursive: true });
  for (const dir of ['js/', 'api/', 'apps/']) mkdirSync(new URL(dir, out), { recursive: true });
  for (const f of ['version.js', 'plan.js']) cpSync(new URL(`src/${f}`, ROOT), new URL(`js/${f}`, out));

  write('api/apps.json', JSON.stringify(list.map(({ id, name, homepage, images }) => ({ id, name, homepage, images })), null, 2));
  for (const app of list) {
    write(`api/${app.id}.json`, JSON.stringify(app, null, 2));
    write(`apps/${app.id}.html`, appPage(app, abs, base));
  }

  const index = readFileSync(new URL('index.html', out), 'utf8')
    .replace('<!--OPTIONS-->', list.map(a => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('\n          '))
    .replace('<!--ROWS-->', list.map(a => `<tr><td><a href="apps/${esc(a.id)}.html">${esc(a.name)}</a></td><td class="num">${a.releases.length}</td><td>${esc(summary(a))}</td></tr>`).join('\n        '))
    .replace('<!--CANONICAL-->', base ? `<link rel="canonical" href="${esc(abs(''))}">` : '')
    .replace('<!--JSONLD-->', jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'canupgrade',
      description: TAGLINE,
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      ...(base && { url: base }),
      distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: abs('api/apps.json') }],
    }));
  write('index.html', index);

  write('llms.txt', llmsTxt(list, abs));
  write('llms-full.txt', llmsFull(list));
  write('robots.txt', `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${abs('sitemap.xml')}\n` : ''}`);
  if (base) {
    const urls = ['', ...list.map(a => `apps/${a.id}.html`)].map(p => `  <url><loc>${esc(abs(p))}</loc></url>`);
    write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  }
  return list.length;
}

function summary(app) {
  const parts = [];
  if (app.majors && !app.majors.skip) parts.push('major versions cannot be skipped');
  if (app.majors?.breaking) parts.push('every major upgrade needs a migration');
  const stops = app.releases.filter(r => r.requires).length;
  if (stops) parts.push(`${stops} required intermediate version${stops > 1 ? 's' : ''}`);
  if (!parts.length && app.notes?.length) parts.push('general upgrade rules only');
  return parts.join(', ');
}

function appPage(app, abs, base) {
  const title = `Upgrading ${app.name}: breaking changes and required versions`;
  const rows = [...app.releases].reverse().map(r => `
      <tr id="v${esc(r.version)}">
        <td class="v">${esc(r.version)}${r.requires ? `<div class="req">from ${esc(r.requires)} or later only</div>` : ''}</td>
        <td><ul>${r.actions.map(a => `<li>${rich(a)}</li>`).join('')}</ul><a class="src" href="${esc(r.source)}">release note</a></td>
      </tr>`).join('');

  const rules = [];
  if (app.majors) rules.push(...app.majors.actions.map(text => ({ text, source: app.majors.source })));
  rules.push(...(app.notes ?? []));

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · canupgrade</title>
  <meta name="description" content="${esc(`What to do before upgrading ${app.name}: ${summary(app) || 'known breaking releases'}, with links to every upstream release note.`)}">
  <link rel="stylesheet" href="../style.css">
  ${base ? `<link rel="canonical" href="${esc(abs(`apps/${app.id}.html`))}">\n  ` : ''}${jsonLd({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    about: { '@type': 'SoftwareApplication', name: app.name, url: app.homepage },
    url: abs(`apps/${app.id}.html`),
    citation: [...new Set([...app.releases.map(r => r.source), ...rules.map(r => r.source)])],
  })}
</head>
<body>
  <main>
    <p class="crumb"><a href="../">canupgrade</a> / ${esc(app.id)}</p>
    <h1>Upgrading ${esc(app.name)}</h1>
    <p>Everything known to need manual work when upgrading <a href="${esc(app.homepage)}">${esc(app.name)}</a>. Each line links to the upstream page it comes from. To check your own versions, use the <a href="../?app=${esc(app.id)}">form on the home page</a>.</p>
    ${rules.length ? `<h2>Rules for every upgrade</h2>
    <ul>${rules.map(r => `<li>${rich(r.text)} <a class="src" href="${esc(r.source)}">source</a></li>`).join('')}</ul>` : ''}
    ${app.releases.length ? `<h2>Releases that need manual steps</h2>
    <table>
      <thead><tr><th>Version</th><th>What to do</th></tr></thead>
      <tbody>${rows}
      </tbody>
    </table>` : ''}
    <p class="muted">Not listed here does not mean safe: it means nobody has added it yet. Docker image${app.images.length > 1 ? 's' : ''}: ${app.images.map(i => `<code>${esc(i)}</code>`).join(', ')}. Raw data: <a href="../api/${esc(app.id)}.json">${esc(app.id)}.json</a>.</p>
  </main>
</body>
</html>
`;
}

function llmsTxt(list, abs) {
  return `# canupgrade

> ${TAGLINE}

Use it to answer questions like "can I upgrade Immich from 1.120 to 3.0?" or "do I need an intermediate version?". Every fact links to an upstream release note or documentation page: cite it.

## Apps

${list.map(a => `- [${a.name}](${abs(`apps/${a.id}.html`)}): ${summary(a) || 'known breaking releases'}; raw data at ${abs(`api/${a.id}.json`)}`).join('\n')}

## Data and tools

- [App list (JSON)](${abs('api/apps.json')}): ids, names and Docker images
- [Full database as text](${abs('llms-full.txt')}): every rule and breaking release in one file
- Upgrade plan for any two versions: the home page accepts \`?app=<id>&from=<version>&to=<version>\`
- MCP server: \`npx -y -p @ark2ai/canupgrade canupgrade-mcp\`, tools \`list_apps\` and \`plan_upgrade\`
- CLI: \`npx @ark2ai/canupgrade <app> <from> [to]\` or \`npx @ark2ai/canupgrade scan docker-compose.yml\`
`;
}

function llmsFull(list) {
  return list.map(app => {
    const lines = [`# ${app.name} (${app.id})`, '', `Homepage: ${app.homepage}`, `Docker images: ${app.images.join(', ')}`];
    if (app.majors) {
      lines.push('', `Major versions can${app.majors.skip ? '' : 'not'} be skipped.${app.majors.breaking ? ' Every major upgrade needs manual work.' : ''}`);
      lines.push(...app.majors.actions.map(a => `- ${a}`), `Source: ${app.majors.source}`);
    }
    for (const n of app.notes ?? []) lines.push('', `Note: ${n.text}`, `Source: ${n.source}`);
    for (const r of app.releases) {
      lines.push('', `## ${app.name} ${r.version}${r.requires ? ` (requires ${r.requires} or later first)` : ''}`);
      lines.push(...r.actions.map(a => `- ${a}`), `Source: ${r.source}`);
    }
    return lines.join('\n');
  }).join('\n\n---\n\n') + '\n';
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const count = build();
  console.log(`built ${count} apps into public/${process.env.SITE_URL ? '' : ' (no SITE_URL: sitemap skipped, links relative)'}`);
}
