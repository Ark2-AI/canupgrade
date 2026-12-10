import { plan } from './js/plan.js';

const form = document.querySelector('#ask');
const out = document.querySelector('#result');
const cache = {};

const getApp = id => (cache[id] ??= fetch(`api/${encodeURIComponent(id)}.json`).then(r => {
  if (!r.ok) throw new Error(`No data for ${id}.`);
  return r.json();
}));

function el(tag, text, className) {
  const e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (className) e.className = className;
  return e;
}

// Turns `code` spans from the data into <code> elements without using innerHTML.
function rich(tag, text) {
  const e = el(tag);
  text.split('`').forEach((part, i) => e.append(i % 2 ? el('code', part) : part));
  return e;
}

function source(url, label = 'release note') {
  const a = el('a', label, 'src');
  a.href = url;
  return a;
}

function render(p) {
  const verdicts = {
    'nothing-to-do': `You are already at or past ${p.to}. Nothing to do.`,
    'no-known-issues': `${p.from} to ${p.to}: nothing recorded that breaks. That only means nobody has added one yet, so skim the release notes anyway.`,
    'manual-steps': `${p.from} to ${p.to}: this one needs some work.`,
  };
  const nodes = [el('p', verdicts[p.verdict], `verdict ${p.verdict}`)];

  if (p.stops.length) {
    nodes.push(el('h3', 'Stop at these versions first'));
    const ol = el('ol');
    for (const s of p.stops) {
      const li = el('li');
      li.append(el('span', s.version, 'v'), ` ${s.reason}. `, source(s.source, 'source'));
      ol.append(li);
    }
    nodes.push(ol);
  }

  if (p.breaking.length) {
    nodes.push(el('h3', 'Changes to make on the way'));
    for (const b of p.breaking) {
      const ul = el('ul');
      b.actions.forEach(a => ul.append(rich('li', a)));
      const h4 = el('h4');
      h4.append(el('span', b.version, 'v'), source(b.source));
      nodes.push(h4, ul);
    }
  }

  if (p.notes.length) {
    nodes.push(el('h3', 'Good to know'));
    const ul = el('ul');
    for (const n of p.notes) {
      const li = rich('li', n.text);
      li.append(' ', source(n.source, 'source'));
      ul.append(li);
    }
    nodes.push(ul);
  }

  out.replaceChildren(...nodes);
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const q = Object.fromEntries(new FormData(form));
  history.replaceState(null, '', `?${new URLSearchParams(Object.entries(q).filter(([, v]) => v))}`);
  try {
    render(plan(await getApp(q.app), q.from.trim(), q.to.trim() || undefined));
  } catch (err) {
    out.replaceChildren(el('p', err.message, 'error'));
  }
});

// Shareable links: ?app=immich&from=1.118.0&to=3.0.0
const params = new URLSearchParams(location.search);
for (const [k, v] of params) if (form.elements[k]) form.elements[k].value = v;
if (params.get('app') && params.get('from')) form.requestSubmit();
