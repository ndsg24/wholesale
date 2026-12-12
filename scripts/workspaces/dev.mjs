import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { apps, portFor, root } from './apps.mjs';

const { values } = parseArgs({
  options: {
    port: { type: 'string', short: 'p', default: process.env.PORT || '3000' },
    hostname: { type: 'string', short: 'H', default: '127.0.0.1' },
    webpack: { type: 'boolean' },
  },
});
const base = Number(values.port);

if (!Number.isInteger(base) || base < 1 || base + apps.length - 1 > 65535) {
  throw new Error('Invalid storefront port range.');
}

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const servers = [];
let stopping = false;

function stop(code) {
  if (stopping) {
    return;
  }

  stopping = true;
  process.exitCode = code;

  for (const child of servers) {
    child.kill('SIGTERM');
  }
}

for (const app of apps) {
  const port = portFor(app, base);
  const server = spawn(
    process.execPath,
    [
      next,
      'dev',
      '--hostname',
      values.hostname,
      '--port',
      String(port),
      ...(values.webpack ? ['--webpack'] : []),
    ],
    {
      cwd: path.join(root, 'apps', app),
      stdio: 'inherit',
      env: { ...process.env, STOREFRONT_DEV_PORT: String(base) },
    },
  );
  servers.push(server);
  server.on('exit', (code) => stop(code ?? 1));
  server.on('error', () => stop(1));
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
