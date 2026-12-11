import { readFileSync, readdirSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import { compare, parse as parseVersion } from './version.js';

export const DATA_DIR = new URL('../data/', import.meta.url);

const isUrl = s => typeof s === 'string' && s.startsWith('https://');
const isList = (v, check) => Array.isArray(v) && v.length > 0 && v.every(check);

// Every fact must point to the upstream page it comes from. That rule is the whole point of the database.
export function validate(app, file) {
  const errors = [];
  const need = (ok, msg) => { if (!ok) errors.push(`${file}: ${msg}`); };

  if (!app || typeof app !== 'object') return [`${file}: not a YAML mapping`];
  need(app.id === file.replace(/\.ya?ml$/, ''), 'id must match the file name');
  need(typeof app.name === 'string' && app.name, 'name is missing');
  need(isUrl(app.homepage), 'homepage must be an https URL');
  need(isList(app.images, i => typeof i === 'string'), 'images must be a list of Docker image names');
  need(app.upstream === undefined || isList(app.upstream, isUrl), 'upstream must be a list of https URLs (GitHub repo or release notes page)');
  need(app.checked === undefined || (typeof app.checked === 'string' && parseVersion(app.checked)), 'checked must be a quoted version');

  (app.releases ?? []).forEach((r, i) => {
    const at = `releases[${i}]`;
    need(typeof r.version === 'string' && parseVersion(r.version), `${at}.version must be a quoted version like "1.2.3"`);
    need(typeof r.breaking === 'boolean', `${at}.breaking must be true or false`);
    need(r.requires === undefined || (typeof r.requires === 'string' && parseVersion(r.requires)), `${at}.requires must be a quoted version`);
    need(isList(r.actions, a => typeof a === 'string'), `${at}.actions must be a list of sentences`);
    need(isUrl(r.source), `${at}.source must be an https URL`);
  });

  if (app.majors !== undefined) {
    need(typeof app.majors.skip === 'boolean', 'majors.skip must be true or false');
    need(typeof app.majors.breaking === 'boolean', 'majors.breaking must be true or false');
    need(isList(app.majors.actions, a => typeof a === 'string'), 'majors.actions must be a list of sentences');
    need(isUrl(app.majors.source), 'majors.source must be an https URL');
  }

  (app.notes ?? []).forEach((n, i) => need(typeof n.text === 'string' && isUrl(n.source), `notes[${i}] needs text and an https source`));
  return errors;
}

export function loadAll(dir = DATA_DIR) {
  const apps = {};
  const errors = [];
  for (const file of readdirSync(dir).filter(f => /\.ya?ml$/.test(f)).sort()) {
    let app;
    try {
      app = parseYaml(readFileSync(new URL(file, dir), 'utf8'));
    } catch (e) {
      errors.push(`${file}: ${e.message}`);
      continue;
    }
    const found = validate(app, file);
    if (found.length) { errors.push(...found); continue; }
    app.releases = [...(app.releases ?? [])].sort((a, b) => compare(a.version, b.version));
    apps[app.id] = app;
  }
  return { apps, errors };
}
