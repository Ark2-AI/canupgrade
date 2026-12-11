import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadAll } from '../src/db.js';
import { findByImage, interpolate, scanCompose } from '../src/compose.js';
import { createHandler } from '../src/mcp.js';
import { build } from '../scripts/build.js';
import { githubRepo, htmlToText, parseCandidates } from '../scripts/fetch-upstream.js';

const { apps } = loadAll();
const bin = name => fileURLToPath(new URL(`../${name}`, import.meta.url));
const run = (file, args, input) => spawnSync(process.execPath, [bin(file), ...args], { encoding: 'utf8', input });

function composeDir() {
  const dir = mkdtempSync(join(tmpdir(), 'canupgrade-'));
  writeFileSync(join(dir, 'compose.yaml'), `services:
  immich-server:
    image: ghcr.io/immich-app/immich-server:\${IMMICH_VERSION:-release}
  database:
    image: docker.io/library/postgres:16.4@sha256:abc
  redis:
    image: redis
  web:
    build: .
`);
  writeFileSync(join(dir, '.env'), 'IMMICH_VERSION=v1.130.0\n');
  return dir;
}

test('compose scan reads .env and normalizes image names', () => {
  const file = join(composeDir(), 'compose.yaml');
  const found = scanCompose(file, {});
  assert.deepEqual(found.map(f => [f.service, f.tag]), [['immich-server', 'v1.130.0'], ['database', '16.4'], ['redis', 'latest']]);
  assert.equal(findByImage(apps, found[1].image).id, 'postgres');
  assert.equal(scanCompose(file, { IMMICH_VERSION: 'v2' })[0].tag, 'v2');
  assert.equal(interpolate('a:${NOPE}', {}), 'a:');
});

test('cli: check, scan and errors', () => {
  const check = run('bin/canupgrade.js', ['immich', '1.100.0']);
  assert.equal(check.status, 2);
  assert.match(check.stdout, /1\.107\.2/);

  const scan = run('bin/canupgrade.js', ['scan', join(composeDir(), 'compose.yaml'), '--json']);
  assert.equal(scan.status, 2);
  assert.equal(JSON.parse(scan.stdout).find(r => r.service === 'immich-server').verdict, 'manual-steps');

  const unknown = run('bin/canupgrade.js', ['nope', '1.0.0']);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /unknown app/);
});

test('mcp handler', () => {
  const handle = createHandler(apps, '0.0.0');
  assert.equal(handle({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }).result.serverInfo.name, 'canupgrade');
  assert.equal(handle({ jsonrpc: '2.0', id: 2, method: 'tools/list' }).result.tools.length, 2);

  const ok = handle({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'plan_upgrade', arguments: { app: 'immich', from: '1.100.0' } } });
  assert.equal(JSON.parse(ok.result.content[0].text).verdict, 'manual-steps');

  const bad = handle({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'plan_upgrade', arguments: { app: 'nope', from: '1' } } });
  assert.equal(bad.result.isError, true);

  assert.equal(handle({ jsonrpc: '2.0', id: 5, method: 'nope' }).error.code, -32601);
  assert.equal(handle({ jsonrpc: '2.0', method: 'notifications/initialized' }), null);
});

test('mcp server over stdio', () => {
  const input = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'list_apps', arguments: {} } },
  ].map(m => JSON.stringify(m)).join('\n') + '\nnot json\n';
  const out = run('mcp/server.js', [], input).stdout.trim().split('\n').map(l => JSON.parse(l));
  assert.deepEqual(out.map(m => m.id), [1, 2, null]);
  assert.ok(JSON.parse(out[1].result.content[0].text).some(a => a.id === 'immich'));
  assert.equal(out[2].error.code, -32700);
});

test('site build', () => {
  const out = pathToFileURL(mkdtempSync(join(tmpdir(), 'canupgrade-site-')) + '/');
  build(out, 'https://example.org/canupgrade');
  const read = p => readFileSync(new URL(p, out), 'utf8');

  assert.doesNotMatch(read('index.html'), /<!--(OPTIONS|ROWS|JSONLD)-->/);
  assert.match(read('index.html'), /<option value="immich">Immich<\/option>/);
  assert.match(read('apps/immich.html'), /from 1\.107\.2 or later only/);
  assert.match(read('llms.txt'), /https:\/\/example\.org\/canupgrade\/apps\/immich\.html/);
  assert.match(read('llms-full.txt'), /requires 1\.132\.0 or later first/);
  assert.match(read('robots.txt'), /Sitemap: https:\/\/example\.org\/canupgrade\/sitemap\.xml/);
  assert.ok(existsSync(new URL('js/plan.js', out)));
  assert.equal(JSON.parse(read('api/immich.json')).id, 'immich');
});

test('upstream note helpers', () => {
  assert.equal(githubRepo('https://github.com/immich-app/immich'), 'immich-app/immich');
  assert.equal(githubRepo('https://github.com/immich-app/immich/releases'), null);
  assert.equal(githubRepo('https://docs.gitlab.com/update/'), null);
  assert.equal(htmlToText('<nav>menu</nav><h2>Breaking</h2><ul><li>Set A &amp; B</li></ul><script>x()</script>'), '### Breaking\n- Set A & B');
  assert.deepEqual(parseCandidates('# comment\nlinkwarden https://github.com/linkwarden/linkwarden https://docs.linkwarden.app\n\n'),
    [{ id: 'linkwarden', name: 'linkwarden', upstream: ['https://github.com/linkwarden/linkwarden', 'https://docs.linkwarden.app'] }]);
  for (const app of Object.values(loadAll().apps)) assert.ok(app.upstream?.length, `${app.id} has no upstream URLs`);
});

test('cli: --version and unknown options', () => {
  const pkg = JSON.parse(readFileSync(bin('package.json'), 'utf8'));
  const v = spawnSync(process.execPath, [bin('bin/canupgrade.js'), '--version'], { encoding: 'utf8' });
  assert.equal(v.stdout.trim(), pkg.version);
  const bad = spawnSync(process.execPath, [bin('bin/canupgrade.js'), '--jsno', 'immich', '1.0.0'], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /unknown option "--jsno"/);
});

test('site build: canonical links only with a site URL', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cu-site-'));
  build(pathToFileURL(dir + '/'), 'https://example.org/canupgrade');
  assert.match(readFileSync(join(dir, 'index.html'), 'utf8'), /<link rel="canonical" href="https:\/\/example\.org\/canupgrade\/">/);
  assert.match(readFileSync(join(dir, 'apps/immich.html'), 'utf8'), /rel="canonical" href="https:\/\/example\.org\/canupgrade\/apps\/immich\.html"/);
  const plain = mkdtempSync(join(tmpdir(), 'cu-site-'));
  build(pathToFileURL(plain + '/'), '');
  assert.doesNotMatch(readFileSync(join(plain, 'index.html'), 'utf8'), /canonical|CANONICAL/);
});
