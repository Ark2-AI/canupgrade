import { plan } from './plan.js';

export const TOOLS = [
  {
    name: 'list_apps',
    description: 'List the self-hosted apps covered by the canupgrade database, with their Docker image names.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'plan_upgrade',
    description: 'Check whether a self-hosted app can be upgraded from one version to another. Returns the intermediate versions to stop at, the breaking changes with the manual steps, and the upstream release note behind each one. Cite those sources in your answer.',
    inputSchema: {
      type: 'object',
      properties: {
        app: { type: 'string', description: 'App id from list_apps, e.g. "immich"' },
        from: { type: 'string', description: 'Version running now, e.g. "1.130.2"' },
        to: { type: 'string', description: 'Target version. Defaults to the newest version in the database.' },
      },
      required: ['app', 'from'],
    },
  },
];

const text = value => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] });

class RpcError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

// Returns a function that answers one JSON-RPC message, or null for notifications.
export function createHandler(apps, version) {
  function callTool({ name, arguments: args = {} } = {}) {
    try {
      if (name === 'list_apps') return text(Object.values(apps).map(({ id, name, images }) => ({ id, name, images })));
      if (name === 'plan_upgrade') {
        const app = apps[args.app];
        if (!app) throw new Error(`unknown app "${args.app}". Call list_apps to see the ids.`);
        return text(plan(app, args.from, args.to));
      }
      throw new RpcError(-32602, `unknown tool ${name}`);
    } catch (e) {
      if (e instanceof RpcError) throw e;
      return { content: [{ type: 'text', text: e.message }], isError: true };
    }
  }

  const methods = {
    initialize: params => ({
      protocolVersion: params?.protocolVersion ?? '2025-06-18',
      capabilities: { tools: {} },
      serverInfo: { name: 'canupgrade', version },
    }),
    ping: () => ({}),
    'tools/list': () => ({ tools: TOOLS }),
    'tools/call': callTool,
  };

  return msg => {
    if (msg.id === undefined) return null;
    try {
      const method = methods[msg.method];
      if (!method) throw new RpcError(-32601, `unknown method ${msg.method}`);
      return { jsonrpc: '2.0', id: msg.id, result: method(msg.params) };
    } catch (e) {
      return { jsonrpc: '2.0', id: msg.id, error: { code: e.code ?? -32603, message: e.message } };
    }
  };
}
