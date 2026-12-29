import assert from 'node:assert/strict';
import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
// Exercise the dependencies used by coverage, including any nested resolutions.
const coverageRequire = createRequire(require.resolve('babel-plugin-istanbul'));
const TestExclude = coverageRequire('test-exclude');
const excludeRequire = createRequire(coverageRequire.resolve('test-exclude'));
const { glob } = excludeRequire('glob');
const { minimatch } = excludeRequire('minimatch');

const fixtureFiles = [
  'src/main.ts',
  'src/helpers/util.js',
  'src/skip.ts',
  'src/.hidden.ts',
  'src/.internal/hidden.ts',
  'src/private/keep.ts',
  'src/private/omit.ts',
  'src/main.test.ts',
  'src/data.json',
  'test/main.test.ts',
  'node_modules/fixture/index.js',
  'coverage/result.js',
  'README.md',
];

const includedFiles = ['src/.hidden.ts', 'src/.internal/hidden.ts', 'src/helpers/util.js', 'src/main.ts'];
const exclusions = ['src/skip.ts', 'src/private/**', '**/*.test.ts'];

async function createFixture(t) {
  const temporaryRoot = await realpath(tmpdir());
  const prefix = 'mathjslab-coverage-';
  const root = await realpath(await mkdtemp(join(temporaryRoot, prefix)));
  t.after(async () => {
    const resolvedRoot = await realpath(root);
    // Only remove the fixture created directly inside the resolved temp folder.
    assert.equal(resolvedRoot, root);
    assert.equal(dirname(resolvedRoot), temporaryRoot);
    assert.ok(basename(resolvedRoot).startsWith(prefix));
    await rm(resolvedRoot, { recursive: true, force: true });
  });
  for (const file of fixtureFiles) {
    const target = join(root, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, '// coverage dependency fixture\n');
  }
  return root;
}

function assertFiles(actual, expected) {
  assert.ok(Array.isArray(actual));
  assert.ok(actual.every((file) => typeof file === 'string'));
  assert.deepEqual([...actual].sort(), [...expected].sort());
}

test('coverage dependency contracts', async (t) => {
  const root = await createFixture(t);

  await t.test('named glob supports synchronous and Promise file lists', async () => {
    const options = { cwd: root, nodir: true, dot: true, posix: true, ignore: exclusions };
    assertFiles(glob.sync('src/**/*.{ts,js}', options), includedFiles);
    assertFiles(await glob('src/**/*.{ts,js}', options), includedFiles);
  });

  await t.test('default coverage exclusions retain source files and hidden paths', async () => {
    const exclude = new TestExclude({ cwd: root, extension: ['.ts', '.js'] });
    const expected = [...includedFiles, 'src/skip.ts', 'src/private/keep.ts', 'src/private/omit.ts'];
    assertFiles(exclude.globSync(), expected);
    assertFiles(await exclude.glob(), expected);
    assert.equal(exclude.shouldInstrument(join(root, 'src', '.hidden.ts')), true);
    assert.equal(exclude.shouldInstrument(join(root, 'src', '.internal', 'hidden.ts')), true);
    assert.equal(exclude.shouldInstrument(join(root, 'test', 'main.test.ts')), false);
    assert.equal(exclude.shouldInstrument(join(root, 'node_modules', 'fixture', 'index.js')), false);
    assert.equal(exclude.shouldInstrument(join(root, 'coverage', 'result.js')), false);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'data.json')), false);
    assert.equal(exclude.shouldInstrument(join(dirname(root), 'outside.ts')), false);
  });

  await t.test('include and exclude patterns select the same files in both modes', async () => {
    const exclude = new TestExclude({ cwd: root, extension: ['.ts', '.js'], include: ['src/**'], exclude: exclusions });
    assertFiles(exclude.globSync(), includedFiles);
    assertFiles(await exclude.glob(), includedFiles);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'main.ts')), true);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'skip.ts')), false);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'private', 'omit.ts')), false);
  });

  await t.test('a negated exclusion restores only the selected source file', async () => {
    const exclude = new TestExclude({
      cwd: root,
      extension: ['.ts', '.js'],
      include: ['src/**'],
      exclude: [...exclusions, '!src/private/keep.ts'],
    });
    const expected = [...includedFiles, 'src/private/keep.ts'];
    assertFiles(exclude.globSync(), expected);
    assertFiles(await exclude.glob(), expected);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'private', 'keep.ts')), true);
    assert.equal(exclude.shouldInstrument(join(root, 'src', 'private', 'omit.ts')), false);
  });

  await t.test('the coverage matcher respects ordinary Windows path boundaries', () => {
    const options = { dot: true, windowsPathsNoEscape: true, platform: 'win32' };
    const pattern = 'C:\\mathjslab-coverage\\**';
    assert.equal(minimatch('C:\\mathjslab-coverage\\src\\main.ts', pattern, options), true);
    assert.equal(minimatch('C:\\mathjslab-coverage\\.internal\\hidden.ts', pattern, options), true);
    assert.equal(minimatch('C:\\mathjslab-coverage-other\\src\\main.ts', pattern, options), false);
    assert.equal(minimatch('D:\\mathjslab-coverage\\src\\main.ts', pattern, options), false);
  });
});
