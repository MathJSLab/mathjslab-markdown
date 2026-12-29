import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { npmCommand, release } from '../../script/npm-release.mjs';

test('release wrapper packs a real CLI artifact and preserves its exact bytes without running hooks', { timeout: 60000 }, () => {
  mkdirSync('test-results', { recursive: true });
  const directory = mkdtempSync(path.resolve('test-results/npm-pack-'));
  const manifest = {
    name: 'mathjslab-markdown',
    version: '0.12.0',
    type: 'module',
    license: 'MIT',
    files: ['dist/', 'LICENSE'],
    exports: { '.': './dist/source/core.js', './compat/*': './dist/source/*.js' },
    types: './dist/types/core.d.ts',
    publishConfig: { registry: 'https://registry.npmjs.org/', access: 'public' },
    // These reviewed hook commands deliberately have no backing tasks here.
    // Packing must succeed without executing either of them.
    scripts: { prepublishOnly: 'npm run release:check', prepack: 'npm run build && npm run verify:distribution' },
  };
  writeFileSync(path.join(directory, 'package.json'), JSON.stringify(manifest));
  writeFileSync(path.join(directory, 'LICENSE'), 'MIT\n');
  for (const [folder, name, content] of [
    ['source', 'core.js', 'export const fixture = true;'],
    ['types', 'core.d.ts', 'export declare const fixture: true;'],
    ['browser', 'core.js', 'export const fixture = true;'],
  ]) {
    mkdirSync(path.join(directory, 'dist', folder), { recursive: true });
    writeFileSync(path.join(directory, 'dist', folder, name), content);
  }
  const calls = [];
  const run = (args, options) => {
    calls.push(args);
    return npmCommand([...args, '--cache', path.join(directory, 'cache')], { ...options, cwd: directory });
  };
  assert.equal(release({ command: 'pack' }, { directory, run, log: () => {} }), 'packed');
  const saved = path.join(directory, 'test-results/npm-release/mathjslab-markdown-0.12.0');
  assert.deepEqual(readFileSync(path.join(directory, 'mathjslab-markdown-0.12.0.tgz')), readFileSync(path.join(saved, 'mathjslab-markdown-0.12.0.tgz')));
  assert.match(JSON.parse(readFileSync(path.join(saved, 'release.json'))).integrity, /^sha512-/);
  assert.equal(
    calls.some((args) => args[0] === 'stage'),
    false,
    'Packing must not require the staging CLI in existing validation workflows.',
  );
});

test('official CLI dry-run runs directory hooks, but saved tarballs run none and never write the registry', { timeout: 60000 }, async (context) => {
  assert.ok(process.env.npm_execpath, 'Run with npm run test:publishing.');
  const version = spawnSync(process.execPath, [process.env.npm_execpath, '--version'], { encoding: 'utf8', windowsHide: true, timeout: 10000 });
  assert.equal(version.status, 0, 'Could not determine the invoking npm version.');
  const [major, minor] = version.stdout.trim().split('.').map(Number);
  const [nodeMajor, nodeMinor] = process.versions.node.split('.').map(Number);
  if (major < 11 || (major === 11 && minor < 15) || nodeMajor < 22 || (nodeMajor === 22 && nodeMinor < 14)) {
    context.skip('Official staging smoke test needs npm >=11.15.0 and Node >=22.14.0; older supported tools can still prepare/validate packages.');
    return;
  }
  mkdirSync('test-results', { recursive: true });
  const directory = mkdtempSync(path.resolve('test-results/npm-lifecycle-'));
  const events = ['prepublishOnly', 'prepack', 'prepare', 'postpack', 'publish', 'postpublish'];
  writeFileSync(
    path.join(directory, 'package.json'),
    JSON.stringify({
      name: 'mathjslab-markdown',
      version: '0.12.0',
      type: 'module',
      license: 'MIT',
      files: ['index.js', 'LICENSE', 'hooks.cjs'],
      scripts: Object.fromEntries(events.map((event) => [event, 'node hooks.cjs'])),
    }),
  );
  writeFileSync(path.join(directory, 'index.js'), 'export const fixture = true;\n');
  writeFileSync(path.join(directory, 'LICENSE'), 'MIT\n');
  writeFileSync(path.join(directory, 'hooks.cjs'), "require('node:fs').appendFileSync('events.txt', process.env.npm_lifecycle_event + '\\n');\n");
  writeFileSync(path.join(directory, 'events.txt'), '');
  for (const name of ['user.npmrc', 'global.npmrc']) writeFileSync(path.join(directory, name), '');
  const requests = [];
  const server = createServer((request, response) => {
    requests.push({ method: request.method, authorization: Boolean(request.headers.authorization) });
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ name: 'mathjslab-markdown', versions: {}, 'dist-tags': {} }));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const registry = `http://127.0.0.1:${server.address().port}/`;
  const run = (args) =>
    new Promise((resolve, reject) => {
      const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(npm_config_|npm_token$|node_auth_token$)/i.test(name)));
      const child = spawn(
        process.execPath,
        [
          process.env.npm_execpath,
          ...args,
          '--registry',
          registry,
          '--userconfig',
          path.join(directory, 'user.npmrc'),
          '--globalconfig',
          path.join(directory, 'global.npmrc'),
          '--cache',
          path.join(directory, 'cache'),
          '--logs-max=0',
          '--loglevel=silent',
          '--fetch-retries=0',
          '--fetch-timeout=5000',
        ],
        { cwd: directory, env, windowsHide: true, timeout: 20000 },
      );
      let stdout = '';
      child.stdout.on('data', (chunk) => {
        stdout += chunk;
      });
      child.stderr.resume();
      child.once('error', reject);
      child.once('close', (status) => (status === 0 ? resolve(stdout) : reject(Error(`Official CLI fixture failed (${status}).`))));
    });
  try {
    await run(['pack', '--ignore-scripts', '--json']);
    assert.equal(readFileSync(path.join(directory, 'events.txt'), 'utf8'), '');
    await run(['stage', 'publish', '.', '--dry-run', '--ignore-scripts=false', '--access=public', '--tag=latest']);
    assert.deepEqual(readFileSync(path.join(directory, 'events.txt'), 'utf8').trim().split('\n'), events);
    writeFileSync(path.join(directory, 'events.txt'), '');
    await run(['stage', 'publish', './mathjslab-markdown-0.12.0.tgz', '--dry-run', '--ignore-scripts', '--access=public', '--tag=latest']);
    assert.equal(readFileSync(path.join(directory, 'events.txt'), 'utf8'), '');
    assert.ok(requests.length > 0, 'Exercise the local simulated registry.');
    assert.ok(requests.every((request) => request.method === 'GET' && !request.authorization));
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
