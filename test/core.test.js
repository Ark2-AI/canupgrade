import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, parse } from '../src/version.js';
import { loadAll, validate } from '../src/db.js';
import { latest, plan } from '../src/plan.js';

const { apps, errors } = loadAll();

test('versions', () => {
  assert.deepEqual(parse('v1.2.3'), [1, 2, 3]);
  assert.deepEqual(parse('18'), [18, 0, 0]);
  assert.deepEqual(parse('1.37.5-alpine'), [1, 37, 5]);
  assert.equal(parse('release'), null);
  assert.ok(compare('1.10.0', '1.9.9') > 0);
  assert.equal(compare('v2', '2.0.0'), 0);
});

test('bundled data is valid', () => {
  assert.deepEqual(errors, []);
  assert.ok(Object.keys(apps).length >= 5);
});

test('validation rejects facts without a source', () => {
  const app = { id: 'x', name: 'X', homepage: 'https://x.dev', images: ['x/x'], releases: [{ version: '1.0.0', breaking: true, actions: ['do it'] }] };
  assert.match(validate(app, 'x.yaml').join(), /source must be an https URL/);
  app.releases[0].source = 'https://x.dev/1.0.0';
  assert.deepEqual(validate(app, 'x.yaml'), []);
  app.releases[0].version = 18; // unquoted YAML number
  assert.match(validate(app, 'x.yaml').join(), /quoted version/);
});

test('immich: required intermediate versions', () => {
  const p = plan(apps.immich, '1.100.0', '3.0.0');
  assert.equal(p.verdict, 'manual-steps');
  assert.deepEqual(p.stops.map(s => s.version), ['1.107.2', '1.132.0']);
  assert.ok(p.breaking.some(b => b.version === '1.133.0'));
  assert.equal(latest(apps.immich), '3.0.0');
});

test('immich: no stop when already past the requirement', () => {
  const p = plan(apps.immich, '1.132.0', '1.137.0');
  assert.deepEqual(p.stops, []);
  assert.deepEqual(p.breaking.map(b => b.version), ['1.133.0', '1.136.0', '1.137.0']);
});

test('nothing to do when already there', () => {
  assert.equal(plan(apps.immich, '3.0.0').verdict, 'nothing-to-do');
});

test('nextcloud: one major at a time', () => {
  const p = plan(apps.nextcloud, '28.0.3', '30.0.1');
  assert.deepEqual(p.stops.map(s => s.version), ['28.x', '29.x']);
  assert.equal(p.verdict, 'manual-steps');
  assert.equal(plan(apps.nextcloud, '30.0.1', '30.0.4').verdict, 'no-known-issues');
  assert.throws(() => plan(apps.nextcloud, '30.0.1'), /give a target version/);
});

test('postgres: major upgrades need a migration', () => {
  const p = plan(apps.postgres, '16', '18');
  assert.deepEqual(p.breaking.map(b => b.version), ['16 to 18', '18.0']);
  assert.equal(plan(apps.postgres, '17.2', '17.6').verdict, 'no-known-issues');
});

test('bad versions are rejected', () => {
  assert.throws(() => plan(apps.immich, 'latest', '3.0.0'), /does not look like a version/);
});

test('an empty target means the newest known version', () => {
  assert.equal(plan(apps.immich, '1.100.0', '').to, '3.0.0');
  assert.equal(plan(apps.immich, '1.100.0', '  ').to, '3.0.0');
  assert.equal(plan(apps.immich, '1.100.0', null).to, '3.0.0');
});
