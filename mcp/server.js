#!/usr/bin/env node
// MCP server over stdio: one JSON-RPC message per line in, one per line out.
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { loadAll } from '../src/db.js';
import { createHandler } from '../src/mcp.js';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const { apps, errors } = loadAll();
if (errors.length) {
  console.error(`canupgrade-mcp: invalid data\n${errors.join('\n')}`);
  process.exit(1);
}

const handle = createHandler(apps, version);
const send = msg => process.stdout.write(JSON.stringify(msg) + '\n');

createInterface({ input: process.stdin }).on('line', line => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'parse error' } });
  }
  const reply = handle(msg);
  if (reply) send(reply);
});
