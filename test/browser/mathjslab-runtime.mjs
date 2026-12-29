import assert from 'node:assert/strict';
import path from 'node:path';
import webpack from 'webpack';
import { chromium } from 'playwright-core';
import { serveStatic } from '../hdl-browser/static-server.mjs';

const compiler = webpack({
  mode: 'development',
  devtool: false,
  entry: path.resolve('dist/source/markdown-mathjslab.js'),
  experiments: { outputModule: true },
  output: { path: path.resolve('test-results/mathjslab-browser'), filename: 'adapter.js', library: { type: 'module' } },
  resolve: { fallback: { module: false } },
});
await new Promise((resolve, reject) => compiler.run((error, stats) => compiler.close(() => (error || stats.hasErrors() ? reject(error ?? new Error(stats.toString())) : resolve()))));
const server = await serveStatic();
let browser;
try {
  browser = await chromium.launch(process.env.MATHJSLAB_BROWSER_EXECUTABLE ? { executablePath: process.env.MATHJSLAB_BROWSER_EXECUTABLE } : {});
  console.log(`Browser version: ${browser.version()}`);
  const page = await browser.newPage();
  await page.goto(server.url + '/test/browser/structured-blocks.html');
  const result = await page.evaluate(async () => {
    const { createBrowserMathJSLabWorkerExecutor, mathJSLabExtension } = await import('/test-results/mathjslab-browser/adapter.js');
    const calls = [];
    const make = (engine) =>
      createBrowserMathJSLabWorkerExecutor({
        numeric: { engine, complex: { precision: 40 } },
        toMathML: String,
        workerFactory: () => new Worker('/node_modules/mathjslab/lib/mathjslab.runtime-worker.esm2022.js', { type: 'module' }),
        plotRenderer: { render: () => calls.push('mount'), resize: () => calls.push('resize'), dispose: () => calls.push('dispose') },
      });
    const a = make('decimal'),
      b = make('number');
    const context = { blockIndex: 0, statementIndex: 0 };
    const check = (condition, message) => {
      if (!condition) throw new Error(message);
    };
    const execute = async (session, source) => {
      const result = await session.execute(source, context);
      check(result.status === 'success', `${source}: ${result.error?.message}`);
      return result;
    };
    const rows = (result) => {
      const output = result.outputs.find((item) => item.type === 'mathml');
      check(output, 'Missing materialized MathML output');
      const math = new DOMParser().parseFromString(output.markup, 'text/html');
      return Array.from(math.querySelectorAll('mtable > mtr'), (row) => Array.from(row.children, (cell) => cell.textContent));
    };
    const componentWorkerLifecycle = async () => {
      const { MarkdownEngine } = await import('/dist/browser/core.js');
      await import('/dist/browser/component-register.js');
      const executor = make('decimal');
      const sessions = [];
      let disposed = 0;
      const engine = new MarkdownEngine({
        profile: 'core',
        extensions: [
          mathJSLabExtension({
            ...executor,
            async createSession(activeContext) {
              const session = await executor.createSession(activeContext);
              sessions.push(session);
              return {
                ...session,
                async dispose() {
                  await session.dispose();
                  disposed++;
                },
              };
            },
          }),
        ],
      });
      const element = document.createElement('markdown-document');
      element.engine = engine;
      const ready = () => new Promise((resolve) => element.addEventListener('markdown-ready', resolve, { once: true }));
      const lesson = (source) => '# Worker lesson\n\n```mathjslab\n' + source + '\n```';
      try {
        element.markdown = lesson('A=[11,12,13;21,22,23]; A');
        const initial = ready();
        document.body.append(element);
        await initial;
        const first = element.documentSession;
        const matrix = element.shadowRoot.querySelector('.mathjslab-result mtable');
        check(matrix?.textContent === '111213212223', 'component preserves matrix rows in Shadow DOM');
        check(sessions.length === 1, 'component owns one execution session');

        const replaced = ready();
        element.markdown = lesson('9007199254740993');
        await replaced;
        check(first.disposed && disposed === 1 && sessions.length === 2, 'component replacement awaits old Worker session disposal');
        check(element.shadowRoot.querySelector('.mathjslab-result')?.textContent.includes('9007199254740993'), 'component preserves decimal precision');
        check((await sessions[1].execute('A', context)).status === 'error', 'component replacement has an isolated workspace');

        const previous = element.documentSession;
        element.remove();
        element.markdown = lesson('42');
        const reconnected = ready();
        document.body.append(element);
        await reconnected;
        check(previous.disposed && disposed === 2 && sessions.length === 3, 'component reconnect creates a fresh Worker session');
        check(element.state === 'ready' && element.shadowRoot.querySelector('.mathjslab-result')?.textContent.includes('42'), 'component reconnect renders the current result');
        await element.dispose();
        check(disposed === 3 && element.documentSession === undefined, 'component disposal releases its Worker session');
      } finally {
        await element.dispose();
        element.remove();
        await engine.dispose();
      }
    };
    try {
      const [x, y] = await Promise.all([a.createSession(context), b.createSession(context)]);
      for (const [session, engine] of [
        [x, 'decimal'],
        [y, 'number'],
      ]) {
        check((await session.execute(`configure('real','${engine}');`, context)).status === 'success', 'backend');
        const source = 'A=[11,12,13;21,22,23]; C={A,"kept"}; P=reshape(1:12,2,3,2);';
        const parsed = await session.parse(source, context);
        check(!parsed.error && parsed.statements.length === 3, 'array and cell literal parsing');
        for (const statement of parsed.statements) await execute(session, statement);
        await execute(session, 'assert(A(2)==21); assert(A(3)==12); assert(P(2,3,2)==12);');
        check(
          JSON.stringify(rows(await execute(session, 'A'))) ===
            JSON.stringify([
              ['11', '12', '13'],
              ['21', '22', '23'],
            ]),
          `${engine}: matrix row presentation`,
        );
        check(
          JSON.stringify(rows(await execute(session, 'P(:,:,2)'))) ===
            JSON.stringify([
              ['7', '9', '11'],
              ['8', '10', '12'],
            ]),
          `${engine}: consecutive page presentation`,
        );
        check(
          JSON.stringify(rows(await execute(session, 'C{1}'))) ===
            JSON.stringify([
              ['11', '12', '13'],
              ['21', '22', '23'],
            ]),
          `${engine}: materialized cell payload`,
        );
      }
      const precise = await execute(x, '9007199254740993');
      check(
        precise.outputs.some((output) => output.type === 'mathml' && output.markup.includes('<mn>9007199254740993</mn>')),
        'lossless decimal result rendering',
      );
      const switched = await x.execute("retained=7; configure('real','number'); assert(retained==7);", context);
      check(switched.status === 'success', 'backend switch retains workspace');
      const output = await x.execute('plot([1,2],[3,4]);', context);
      check(output.status === 'success', output.error?.message);
      const plot = output.outputs.find((o) => o.type === 'node');
      document.body.append(plot.node);
      await plot.mount(plot.node);
      await plot.resize(plot.node);
      await plot.dispose();
      plot.node.remove();
      const controller = new AbortController();
      const pending = x.execute('pause(10);', { ...context, signal: controller.signal });
      setTimeout(() => controller.abort(), 50);
      check((await pending).status === 'cancelled', 'cancel');
      try {
        await x.execute('pause(10);', { ...context, executionPolicy: { mathjslab: { timeoutMs: 50 } } });
        throw new Error('missing timeout');
      } catch (error) {
        check(error.code === 'MATHJSLAB_TIMEOUT', 'timeout');
      }
      await x.reset();
      check((await x.execute("configure('real','decimal'); 1+1", context)).status === 'success', 'recovery');
      for (const [name, expression] of [
        ['validation', 'validation_ok'],
        ['classes', 'property_ok && event_ok && index_ok && write_ok && array_ok && concat_ok'],
        ['protocols', 'condition_ok && index_ok && builtin_ok && operator_ok && tail_ok && compound_ok && selection_ok && mapping_ok'],
      ]) {
        const root = '/test/distribution/fixtures/mathjslab/';
        const sources = await Promise.all(
          [`resumable-${name}.m`, `${name}-cycle.m`].map(async (file) => {
            const response = await fetch(root + file);
            if (!response.ok) throw new Error(`Missing fixture: ${file}`);
            return response.text();
          }),
        );
        const result = await x.execute(sources.join('\n') + `\nassert(${expression});`, context);
        check(result.status === 'success', `${name}: ${result.error?.message}`);
        await x.reset();
      }
      await x.dispose();
      await componentWorkerLifecycle();
      check((await y.execute('1+1', context)).status === 'success', 'isolation');
      return calls;
    } finally {
      await Promise.all([a.dispose(), b.dispose()]);
    }
  });
  assert.deepEqual(result, ['mount', 'resize', 'dispose']);
  console.log('Chromium: real core Worker, 3.0 arrays/cells/pages, decimal MathML, component lifecycle, isolation, cancel/timeout/recovery and plots passed');
} finally {
  await browser?.close();
  await server.close();
}
