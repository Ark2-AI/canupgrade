#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { loadAll } from '../src/db.js';
import { latest, plan } from '../src/plan.js';
import { findByImage, scanCompose } from '../src/compose.js';
import { parse } from '../src/version.js';

const HELP = `Usage:
  canupgrade <app> <from> [to]     what stands between two versions (to defaults to the newest known)
  canupgrade scan [compose file]   check every image of a docker compose file
  canupgrade list                  apps in the database

Options:
  --json      machine-readable output
  --version   print the version

Exit codes: 0 nothing known to break, 2 manual steps needed, 1 error.`;

const args = process.argv.slice(2);
const json = args.includes('--json');
const [cmd, ...rest] = args.filter(a => a !== '--json');

if (args.includes('--version') || args.includes('-v')) {
  console.log(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version);
  process.exit(0);
}
const unknown = args.find(a => a.startsWith('-') && !['--json', '-h', '--help'].includes(a));
if (unknown) fail(`unknown option "${unknown}". Run \`canupgrade --help\` for the list.`);

const { apps, errors } = loadAll();
if (errors.length) fail(`the bundled data is invalid:\n${errors.join('\n')}`);

try {
  if (!cmd || cmd === '-h' || cmd === '--help') console.log(HELP);
  else if (cmd === 'list') list();
  else if (cmd === 'scan') scan(rest[0]);
  else check(cmd, rest[0], rest[1]);
} catch (e) {
  fail(e.message);
}

function fail(msg) {
  console.error(`canupgrade: ${msg}`);
  process.exit(1);
}

function list() {
  const rows = Object.values(apps).map(a => ({ id: a.id, name: a.name, images: a.images, releases: a.releases.length }));
  if (json) return console.log(JSON.stringify(rows, null, 2));
  for (const r of rows) console.log(`${r.id.padEnd(14)} ${r.name}  (${r.images.join(', ')})`);
}

function check(id, from, to) {
  const app = apps[id];
  if (!app) throw new Error(`unknown app "${id}". Run \`canupgrade list\` to see what is covered.`);
  if (!from) throw new Error('give the version you run now, e.g. `canupgrade immich 1.130.0`');
  const result = plan(app, from, to);
  if (json) console.log(JSON.stringify(result, null, 2));
  else print(result);
  if (result.verdict === 'manual-steps') process.exitCode = 2;
}

function scan(file) {
  file ??= ['compose.yaml', 'compose.yml', 'docker-compose.yaml', 'docker-compose.yml'].find(f => existsSync(f));
  if (!file || !existsSync(file)) throw new Error('no compose file found, pass its path');

  const results = [];
  for (const { service, image, tag } of scanCompose(file)) {
    const app = findByImage(apps, image);
    if (!app) continue;
    if (!parse(tag)) {
      results.push({ service, image, tag, skipped: `tag "${tag}" is not a version, pin one to check it` });
      continue;
    }
    const target = latest(app);
    results.push({ service, image, tag, ...(target ? plan(app, tag, target) : { app: app.id, name: app.name, verdict: 'rules-only', stops: [], breaking: [], notes: rulesOnly(app) }) });
  }

  if (json) console.log(JSON.stringify(results, null, 2));
  else if (!results.length) console.log(`No image in ${file} is in the database yet.`);
  else results.forEach((r, i) => {
    if (i) console.log('\n' + '-'.repeat(60) + '\n');
    console.log(`[${r.service}] ${r.image}:${r.tag}`);
    if (r.skipped) console.log(`  ${r.skipped}`);
    else print(r);
  });
  if (results.some(r => r.verdict === 'manual-steps')) process.exitCode = 2;
}

// Apps without per-release data still have general rules worth showing.
function rulesOnly(app) {
  const notes = [...(app.notes ?? [])];
  if (app.majors) notes.unshift(...app.majors.actions.map(text => ({ text, source: app.majors.source })));
  return notes;
}

function print(r) {
  const head = {
    'nothing-to-do': `${r.name} ${r.from}: already at or past ${r.to}, nothing to do.`,
    'no-known-issues': `${r.name} ${r.from} -> ${r.to}: no breaking change known in this range.`,
    'manual-steps': `${r.name} ${r.from} -> ${r.to}: manual steps needed.`,
    'rules-only': `${r.name}: no per-release data yet, general rules below.`,
  }[r.verdict];
  console.log(head);

  if (r.stops.length) {
    console.log('\nStop at these versions on the way:');
    r.stops.forEach((s, i) => console.log(`  ${i + 1}. ${s.version.padEnd(10)} ${s.reason}\n     ${s.source}`));
  }
  if (r.breaking.length) {
    console.log('\nBreaking changes on the way:');
    for (const b of r.breaking) {
      console.log(`  ${b.version}`);
      for (const a of b.actions) console.log(`    - ${a}`);
      console.log(`    ${b.source}`);
    }
  }
  if (r.notes.length) {
    console.log('\nGood to know:');
    for (const n of r.notes) console.log(`  - ${n.text}\n    ${n.source}`);
  }
  if (r.verdict === 'no-known-issues') console.log('\nThat only means nobody has recorded one yet. Read the release notes anyway.');
}
