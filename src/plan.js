import { compare, parse } from './version.js';

// Runs in Node and in the browser, so no imports besides version.js.

export function latest(app) {
  return app.releases?.length ? app.releases[app.releases.length - 1].version : null;
}

export function plan(app, from, to) {
  to = to === undefined || to === null || String(to).trim() === '' ? latest(app) : to;
  if (!parse(from)) throw new Error(`"${from}" does not look like a version (expected something like 1.2.3)`);
  if (to == null) throw new Error(`no release data for ${app.name} yet, give a target version`);
  if (!parse(to)) throw new Error(`"${to}" does not look like a version (expected something like 1.2.3)`);

  const base = { app: app.id, name: app.name, from: String(from), to: String(to) };
  if (compare(from, to) >= 0) return { ...base, verdict: 'nothing-to-do', stops: [], breaking: [], notes: [] };

  const releases = (app.releases ?? []).filter(r => compare(r.version, from) > 0 && compare(r.version, to) <= 0);
  const stops = new Map();

  for (const r of releases) {
    if (r.requires && compare(from, r.requires) < 0 && compare(r.requires, to) < 0 && !stops.has(r.requires)) {
      stops.set(r.requires, { version: r.requires, reason: `${r.version} only upgrades from ${r.requires} or later`, source: r.source });
    }
  }

  const [fromMajor] = parse(from);
  const [toMajor] = parse(to);
  if (app.majors && !app.majors.skip) {
    for (let m = fromMajor; m < toMajor; m++) {
      stops.set(`${m}.x`, { version: `${m}.x`, reason: `the latest ${m}.x release first, major versions cannot be skipped`, source: app.majors.source });
    }
  }

  const breaking = releases.filter(r => r.breaking).map(r => ({ version: r.version, actions: r.actions, source: r.source }));
  if (app.majors?.breaking && toMajor > fromMajor) {
    breaking.unshift({ version: `${fromMajor} to ${toMajor}`, actions: app.majors.actions, source: app.majors.source });
  }

  const sortedStops = [...stops.values()].sort((a, b) => compare(a.version, b.version));
  return {
    ...base,
    verdict: sortedStops.length || breaking.length ? 'manual-steps' : 'no-known-issues',
    stops: sortedStops,
    breaking,
    notes: app.notes ?? [],
  };
}
