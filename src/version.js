// Loose version parsing: "v1.2.3", "18", "1.37" all work. Pre-release suffixes are ignored.
export function parse(v) {
  const m = String(v ?? '').trim().replace(/^v/i, '').match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
  if (!m) return null;
  return [m[1], m[2] ?? 0, m[3] ?? 0].map(Number);
}

export function compare(a, b) {
  const x = parse(a);
  const y = parse(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}
