import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parse as parseYaml } from 'yaml';

export function readEnvFile(file) {
  const env = {};
  if (!existsSync(file)) return env;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_]\w*)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return env;
}

// shortcut: covers ${VAR}, ${VAR:-default}, ${VAR-default} and $VAR, not the :? and :+ forms.
export function interpolate(s, env) {
  return s.replace(/\$\{(\w+)(?::?-([^}]*))?\}|\$(\w+)/g, (_, name, fallback, bare) => env[name ?? bare] || fallback || '');
}

export function splitImage(ref) {
  const noDigest = ref.split('@')[0];
  const colon = noDigest.lastIndexOf(':');
  if (colon > noDigest.lastIndexOf('/')) return { image: noDigest.slice(0, colon), tag: noDigest.slice(colon + 1) };
  return { image: noDigest, tag: 'latest' };
}

const normalize = name => name.toLowerCase().replace(/^(docker\.io|index\.docker\.io)\//, '').replace(/^library\//, '');

export function findByImage(apps, image) {
  return Object.values(apps).find(a => a.images.some(i => normalize(i) === normalize(image)));
}

// Shell variables win over .env, like docker compose does.
export function scanCompose(file, env = process.env) {
  const doc = parseYaml(readFileSync(file, 'utf8')) ?? {};
  const vars = { ...readEnvFile(join(dirname(file), '.env')), ...env };
  return Object.entries(doc.services ?? {})
    .filter(([, s]) => s && s.image)
    .map(([service, s]) => ({ service, ...splitImage(interpolate(String(s.image), vars)) }));
}
