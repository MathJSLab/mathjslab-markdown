# MathJSLab 3.0.0 migration and validation

This project targets `mathjslab@^3.0.0`. MathJSLab 3.0.0 has not yet been
published; validation uses the preserved package candidate rather than Git
HEAD, a sibling source link or an archived tarball. The JavaScript/TypeScript
executor contracts, Web Component API, Markdown syntax and advanced Worker
protocol keep their existing public versions.

## Input and preservation

The authoritative engine working tree is
`H:\workarea\mathjslab-project\mathjslab-repositories\mathjslab`. The package
candidate is `test-results/npm-release/mathjslab-3.0.0/mathjslab-3.0.0.tgz`
inside that repository, with its adjacent `release.json`. The receipt
identifies version 3.0.0 and these package hashes:

- SHA-1: `cba90b7bf0353dd9f58abb144dbbbaf57ff56fad`
- Integrity:
  `sha512-Mjh8LuY8cQFzfMIVbpRd6jv4jMRumSlB9inFe6VKL14VMNdU+BfJUowdxO967gRzO+N0w7Gq0x6DXGhh61iSlA==`

The engine's local `doc/numeric-array-model.md`, `CHANGES.md`, source and
package declarations define the technical contract. The engine repository,
candidate and receipt must remain unchanged.

The Markdown repository started on branch `main`, HEAD
`daddb5a2301839789e2294a146d4de1c195925c3`, with an empty staging area and
substantial uncommitted changes, including release tooling, educational
renderers, documentation and examples. The initial file hashes, Git status and
index hash are recorded in the ignored
`test-results/engine-3.0.0/baseline.json`. Existing edits are retained; this
work does not commit, stage, publish or synchronize another repository.

## Storage, syntax and transport boundaries

| Boundary                   | MathJSLab 3.0.0 contract                                                                                   | Markdown integration                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Materialized arrays        | One generic JavaScript `Array`, linear column-major storage; the first dimension varies fastest            | No permanent row layout or numeric coercion is introduced                            |
| Pages                      | Consecutive segments in the same backing array                                                             | Page order is checked through evaluated output and codec transport                   |
| Array identity             | Assigning `array` adopts its identity; direct `array`/`dimension` mutations do not synchronize metadata    | Hosts must use the engine's supported access/construction contracts                  |
| Matrix/cell syntax         | `NodeArrayLiteral` has `type: 'ARRAY_LITERAL'`, `elements`, `rowEnds`, `isCell`; it has no numeric storage | Parsing identifies source statements; evaluation materializes the values             |
| Runtime output             | Explicit text, MathML, data and visualization records                                                      | Rendering uses output records; encoded data is not treated as AST or backing storage |
| Standard browser transport | `RuntimeValueCodec` version 1 preserves its fields, external row/page order and precision decisions        | `RemoteMathJSLabRuntime` uses the engine codec; no protocol bump                     |
| Advanced custom transport  | Structured messages and structured-clone-compatible host payloads                                          | Custom `value: unknown` is forwarded without automatic engine-codec conversion       |
| Raw JSON                   | `JSON.stringify(MultiArray)` exposes the new linear `array`                                                | Raw JSON is not substituted for the runtime codec                                    |
| Row import                 | Positive first dimensions reject excess row width with `RangeError`, at every rank                         | No compatibility importer recreates the retired hidden page width                    |

For zero-based subscripts the backing position is
`i1 + d1*i2 + d1*d2*i3 + ...`. Thus `[1,2;3,4]` materializes with backing slots
`[1,3,2,4]`, while its codec v1 presentation sequence remains `[1,2,3,4]`. The
example illustrates ordering only: complex/decimal elements retain their engine
objects or encoded components, rather than being coerced to JavaScript numbers.

The declarations retain all three mapping variants:

- `rawMap(M, callback(element, columnIndex, row))`, where `row` is a borrowed
  `VectorRef<ElementType>` with `data`, `offset`, `length`, `increment`. Access
  a row element with `row.data[row.offset + j * row.increment]`. Visitation
  remains page, row, column and `columnIndex` remains zero-based.
- `rawMapRowColumn(M, callback(element, i, j))` retains its coordinate form.
- `rawMapLinearIndex(M, callback(element, index, i?, j?))` retains its linear
  index form.

`VectorRef` and `MatrixRef` are public type reexports in `lib-core.d.ts`;
helper exports are selective. A documentation reference change is not proof
that a package symbol was removed. The Markdown library does not call these
mapping routines or access `array[row][column]`, so it does not need a storage
adapter. BLAS/LAPACK descriptors remain the engine's responsibility.

## Integration scope and compatibility

The standard browser executor uses the canonical remote runtime. Its parser
only splits statements and preserves output suppression; it does not encode
syntax nodes as values. It keeps runtime MathML for rendering and leaves
numeric serialization to the runtime. Custom local executors remain injected
through `MathJSLabExecutor`; the library does not invent or require another
local interpreter API.

The advanced `createTransportMathJSLabExecutor`/`MathJSLabWorkerRuntime` path
is a separate protocol for custom executors. `workerProtocol.ts` retains
`MathJSLabWorkerExecutionResult.value?: unknown`; `transportExecutor.ts`
forwards that payload and materializes explicit visualization outputs, while
`workerRuntime.ts` sends the custom handler's result through `postMessage`.
These modules do not invoke `RuntimeValueCodec` automatically. A real Worker
uses structured clone, which does not promise the original class prototypes or
engine value semantics. The custom host remains responsible for suitable
outputs/transport values and for explicit encoding/decoding when it needs the
engine codec. Neither a materialized `MultiArray` nor an AST becomes a codec
value merely by occupying `value: unknown`.

The production adapter retains its existing `NodeInput` annotation and
execution logic. Comments clarify the syntax/value/codec boundaries, while
regressions verify compatibility with the changed engine representation.

The MathJSLab Markdown extension consumes the same statement strings and
explicit output union as before. MathML and plot DOM lifecycles remain
host-owned. The Web Component manages a document session and rendering
resources without depending on engine array storage. Number and decimal
backends remain available, including decimal precision beyond binary floating
point. In the standard browser executor, numeric creation settings are copied
at executor/session creation; reset and Worker recovery retain their existing
initial-snapshot semantics.

The migration preserves public options, entry points, status/error mapping,
semicolon suppression, session isolation, reset, cancellation, timeout and
disposal behavior. The engine dependency advances to a new major; consumers
that inspect engine storage directly must follow that engine's migration
contract. Historical numerical/language divergences are outside this change.
See [integration](integration.md#values-syntax-and-transport-in-mathjslab-300)
and [public API](public-api.md#mathjslab-integration).

## Local validation and future npm installation

The committed dependency declaration is `mathjslab: ^3.0.0`; it must not point
to `file:../mathjslab` or to a machine-specific tarball. The lockfile records
the intended registry URL and the candidate's integrity. That future registry
entry requires publication of exactly the validated bytes. If the coordinated
release changes those bytes, regenerate the lockfile and repeat validation.

Before publication, install the candidate in an isolated prefix under
`test-results/engine-3.0.0/install` with lifecycle scripts disabled. The
project's temporary `node_modules/mathjslab` binding can point to this
installed package for validation; it is ignored local state and does not change
the release dependency declaration. The prior binding must be retained for
recovery. All tests must resolve the candidate's built package and
declarations, not the engine source checkout.

To validate a prepared Markdown archive against the unpublished engine:

```shell
npm run verify:consumer -- path/to/mathjslab-markdown-0.12.0.tgz ../mathjslab/test-results/npm-release/mathjslab-3.0.0/mathjslab-3.0.0.tgz
```

The optional second archive selects local candidate validation and verifies the
adjacent receipt. Without that argument the consumer verifier installs
`mathjslab@3.0.0` from npm. A normal `npm ci`/registry consumer installation
cannot resolve the new engine until publication; successful local archive
validation does not claim that npm installation already works. Publish the
engine first, verify registry bytes against the receipt, then run `npm ci` and
the consumer verifier using npm before releasing Markdown.

Relevant local gates are `typecheck`, `lint`, `test:unit`, `build`,
`verify:distribution`, `test:browser:mathjslab` and `verify:consumer`. The
validation record below distinguishes completed checks from publication
requirements; earlier engine consumer checks do not replace these gates.

## Dependency maintenance

The user's later instruction authorizes updating all project dependencies using
the scripts in `package.json`, extending the original migration-only scope.
This maintenance uses `npm run deps:update`: its existing chain runs
`deps:check -- --upgrade`, `npm install` and `npm update`. The engine remains
the exact unpublished 3.0.0 candidate during validation, with `^3.0.0` retained
as the final public declaration.

A temporary `.ncurc.json` rejection for `mathjslab` prevents dependency
discovery from replacing the unpublished engine with npm's current release. The
engine specification temporarily selects its validated tarball during
installation; `npm_config_ignore_scripts=true` disables dependency lifecycle
scripts. Dependency update commands completed successfully, and the temporary
configuration was removed. The public engine range and registry lock entry were
restored afterward. The manifest and lockfile record the complete version
selection; this maintenance remains separate from organization synchronization
and publication.

The dependency refresh comparison, after the MathJSLab migration, records **36
changes**: 32 existing version updates, three additions (`@typescript/native`,
`@mermaid-js/plugin-html-labels`, `@mermaid-js/mermaid-max`) and removal of the
direct `d3-transition` declaration. The detailed comparison is saved in
`test-results/engine-3.0.0/dependency-updates.json`. Notable major updates are
3Dmol 3, Mermaid 13, ts-loader 10, Webpack CLI 8 and Vega-Embed 8. TypeScript
ESLint resolves to 8.78.0 after the final online installation.

The updated `ts-loader` 10 uses TypeScript 7. Webpack selects that compiler
through `@typescript/native`, an npm alias for `typescript@^7.1.2`. The
existing `typescript` dependency remains the TypeScript 6 compatibility alias
for declaration emission, source checks, Jest and ESLint. Its scripts use
`tsc6` explicitly so the TypeScript 7 package's executable cannot silently
replace the compatibility compiler. The ts-loader override permits the classic
alias to coexist with its selected native compiler.

Browser compilation disables declaration emission in ts-loader. The TypeScript
6 `build:types` step remains authoritative for public declarations, so the
browser build does not produce duplicate declaration assets.

3Dmol 3 requires Node.js 24 for the full dependency installation and renderer
build. The package's core runtime Node.js range remains `^22.13.0 || >=24`;
users enabling optional renderers must also satisfy those renderers'
requirements. Use Node.js `^24.15.0 || >=26.0.0` for dependency maintenance so
the installed `npm-check-updates` requirements are satisfied.

Mermaid 13 separates optional diagram/layout and label capabilities into
packages. The extension imports the official `@mermaid-js/mermaid-max@^13.0.0`
renderer alongside `mermaid@^13.0.0` and
`@mermaid-js/plugin-html-labels@^13.0.0` to retain the existing feature set.
The packages retain their real names so Max's official declaration references
to `mermaid` resolve to the core package without a circular type alias. The
extension creates a private instance and registers the HTML-label loader;
frontmatter `htmlLabels: false` still selects exportable SVG labels, while HTML
labels remain supported for rendering and rejected by standalone SVG export.
The public extension factory and fences are unchanged. See the
[Mermaid guide](extensions/mermaid.md).

The 3Dmol 3.0.0 compatibility recipe is reviewed against the new upstream
source and distributed bundle hash. Its existing optional-OffscreenCanvas guard
remains necessary; generated private runtime files retain that guard. Viewer
disposal uses `GLViewer.destroy()` to release the renderer's resources. The
recipe and its evidence stay in this project; no external repository or
installed dependency source is edited. See the
[recipe](../script/3dmol/README.md).

Marked 18.4 changes the final line feed in fenced code tokens. The Markdown
engine removes only the parser-added line feed from recognized extension
fences, preserving the source contract used with Marked 18.2. Authored spaces,
tabs and blank lines remain intact; indented/custom code tokens are unchanged.
This keeps extension payloads and VCD byte exports stable. Focused source
regressions cover delimiters, indentation, nesting, incomplete fences, CRLF
input and all three security modes.

## Validation results

### Completed package and runtime gates

The
[consolidated local receipt](../test-results/engine-3.0.0/final-validation.json)
records status `passed`, all 11 script gates with exit code 0, the isolated
consumer result, audits, artifact integrity and preservation checks. Validation
ran on Node.js 26.12.1.

The validation environment uses the installed 3.0.0 candidate package. Logs and
machine-readable exit records are under `test-results/engine-3.0.0`.

| Gate                                         | Result                                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `npm run typecheck`                          | Passed                                                                                                         |
| `npm run lint`                               | Passed                                                                                                         |
| `npm run build`                              | Passed; four warnings described below                                                                          |
| `npm run test:unit`                          | 705 tests in 47 suites passed                                                                                  |
| `npm run verify:distribution`                | 28 distribution tests passed; package verifier checked 1,364 files, exports, declarations and relative imports |
| `npm run test:publishing`                    | 35 tests passed                                                                                                |
| `npm run test:hdl:ci`                        | 7 tests passed                                                                                                 |
| Real local/module Worker runtime integration | 6 tests passed                                                                                                 |
| `npm ls --depth=0`                           | Valid dependency tree; exit 0                                                                                  |
| Formatting and whitespace checks             | Task-file format checks and `git diff --check` passed                                                          |
| Isolated archive consumer                    | Imports/SSR, missing optional renderers, public types and 6 local/Worker tests passed                          |
| `npm run test:browser:mathjslab`             | Passed on Chrome 159.0.8154.113, including the Web Component lifecycle                                         |
| `npm run test:visual`                        | Four PNG baselines and all functional visual assertions passed on Chrome 159.0.8154.113                        |
| Complete `npm run test:browser` matrix       | Passed on Chrome 159.0.8154.113, Firefox 162.0.1 and WebKit 27.2                                               |

The four build warnings concern ELK's use of `arguments.callee` in strict mode,
the optional SAX `stream` module, asset size and entry-point size. The
duplicate/outside-input declaration warnings were removed by separating browser
compilation from declaration emission. The warnings remain visible in
`build.log`; the production build completed successfully.

### Validated archive

The prepared archive is
`test-results/engine-3.0.0/markdown-candidate/mathjslab-markdown-0.12.0.tgz`:

- SHA-256: `c20b3062e8c16f2dffcfd8dfdf3fb2e80242a3b6d2064e86b81059a1036ce7cf`
- Integrity:
  `sha512-VCSttTOydi+lbeCAoaviC8MAZezu6uJBtHbKz2f1/zmYu9FiginPwBPBDc3Ckor9AyidXmx49c5dprbxhiWtFA==`
- 1,364 packaged files; 49,530,496 compressed bytes.

The consumer verifier installed that archive and the engine candidate into an
isolated temporary directory, with 21 packages and optional renderers omitted.
The SSR/import checks, missing-optional-renderer behavior, strict public type
checks and six local/module Worker runtime tests passed there. This proves the
local candidate installation route; it does not claim the unpublished npm
engine is already available. The adjacent `validation.json` records archive and
engine integrity. No packaged file is changed after this archive was validated;
this repository-only report is outside its file list.

The installed consumer was also compared with the final packaged workspace
content: all 1,364 files matched, including semantic equality of
`package.json`. The evidence is `markdown-candidate/content-match.json`.

The engine tarball and receipt hashes were checked again and remain identical.
The branch and HEAD are unchanged, and the staging area remains empty.
`preservation.json` also confirms that the Git index hash is unchanged:
`b5140025631fb66780f89ab59a206eafba33c4e16d0c64b6c0f1e9630d489e5c`.

### Browser environment and limits

Playwright is updated to 1.66.1. Its managed Chromium 161 download
(revision 1260) failed with connection reset and DNS resolution errors; the
managed Chromium result is therefore not claimed. The MathJSLab real
Worker/component suite completed successfully using installed Chrome
**159.0.8154.113**. Its log records that actual version and covers
arrays/cells/pages, decimal MathML, component lifecycle, session isolation,
cancellation/timeout/recovery and plots.

The complete browser matrix passed on Chrome 159.0.8154.113, managed Firefox
162.0.1 (revision 1589) and managed WebKit 27.2 (revision 2413), with zero
failures. It covers 72 fragment cases and 288 navigations (24 cases per
browser), 12 example contents and 105 navigations (four contents per browser),
structured blocks across three browsers and six light/Shadow DOM surfaces, and
12 molecular rendering/resize/disposal cases (four per browser).
`test-browser.log.json` records the final exit code 0, with detailed results in
`test-browser.log`.

The earlier Firefox target crash occurred in the restricted tool environment;
the full gate succeeded outside that restriction while preserving native
browser sandboxes, launch options and assertions. The common Markdown browser
runners accept `MATHJSLAB_BROWSER_EXECUTABLE` for an explicit Chromium
executable and log the selected version/path. Default behavior still uses
managed engines; the override does not replace Firefox or WebKit.

The final visual gate ran in isolation outside the restricted tool environment,
with Chrome's native sandbox retained. The only updated visual baseline is
`vega-lite-basic.png`: its width changed from 129 to 130 pixels at the same
348-pixel height. The shared 44,892 pixels have zero differences at the
existing comparator's channel threshold of 25; the additional column is white.
The comparator and the other three baselines were preserved. Review details,
hashes and prior interrupted attempts are retained in `visual-review.json`.

Mermaid 13 draws this fixture's arrowhead as an inline `path.marker`. The
standalone export assertion now compares its count, geometry and visible paint
with the live diagram, while continuing to validate marker URL references and
definitions when present. An independently rendered export image confirms the
arrowhead remains visible. This required a test adaptation rather than an
export implementation change. The final visual gate passed after that review.

The MathJSLab real Worker/Web Component gate was repeated successfully against
the final bundle on Chrome 159.0.8154.113. Its final exit code 0 and log hash
are recorded in `test-browser-mathjslab.log.json`. Test-owned browser processes
were closed after validation; personal Chrome sessions were preserved.

### Dependency audit

This section preserves the audit snapshot from the migration. The subsequent
[development dependency follow-up](development-dependency-audit.md) resolves
these findings with scoped overrides and records the new validation results.

The post-update `npm audit --json` report is saved in the ignored
`test-results/engine-3.0.0/audit-final.json`. It reports **22 affected package
entries: 18 moderate, 4 high, 0 critical**. These entries include parent
packages affected through dependencies; they represent five distinct
advisories, not 22 independent issues. All 25 affected installation paths
listed by the report have `dev: true` in the lockfile.

| Reported issue                                                                       | Affected locked packages                                        | Severity |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------- | -------- |
| [Glob cancellation](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)               | `glob@10.5.0` under `test-exclude`                              | Moderate |
| [Glob ignore-pattern expansion](https://github.com/advisories/GHSA-qxr8-q827-836c)   | `glob@13.0.7` in Jest's dependency chain                        | Moderate |
| [Minimatch pattern amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) | Nested `minimatch@9.0.9` and `10.2.6`                           | Moderate |
| [Minimatch escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4)              | Nested `minimatch@9.0.9` and `10.2.6`                           | Moderate |
| [Parse5 surrogate handling](https://github.com/advisories/GHSA-wp8c-jm64-5g84)       | `parse5@7.3.0` through `jsdom@26.1.0` and `@types/jsdom@21.1.7` | High     |

The four high entries are `parse5` and its affected parents `jsdom`,
`@types/jsdom` and `jest-environment-jsdom`, rather than four separate parser
advisories. The installed root `minimatch@11.0.28` lies outside the reported
affected ranges; earlier nested majors remain. Likewise, `glob@13.0.7` is
outside the cancellation advisory's range, but the ignore-pattern advisory
still covers it. Jest reporters/runtime/configuration and the
`babel-plugin-istanbul`/`test-exclude` coverage chain account for the remaining
propagation.

`npm audit --omit=dev --json` reports **zero vulnerabilities**; its independent
report is `test-results/engine-3.0.0/audit-runtime-final.json`. Both final
reports were generated after the complete installation and manifest
normalization. The retained findings are in development dependencies. They
remain recorded for follow-up; passing functional checks does not remove them.

The audit's suggested fixes select `jest@30.4.2` and
`jest-environment-jsdom@30.4.1`, older than the NCU-selected 30.5.2 versions
and outside the declared `^30.5.2` ranges. These suggestions do not establish
that a downgrade preserves this project's test contract or resolves the
complete toolchain. The affected parents also request older major ranges for
the underlying libraries. No forced downgrade or blanket transitive override
was introduced. Reassess when upstream toolchains adopt compatible corrected
dependencies, and rerun the audit and functional gates with any replacement.

## Organization synchronization boundary

Installation and synchronization scripts were inspected before use.
`install:all`, `repo:sync` and `clone:copy:clean:repository` can clone
`MathJSLab/.github` and overwrite shared files using the organization's
`resource/mathjslab-markdown/copy.repo.config.json`. Synchronization is a
separate maintenance action. Those installation/synchronization convenience
scripts were not run; the authorized dependency maintenance uses `deps:update`
with lifecycle scripts disabled as described above.

The current copy list covers common helpers/configuration only:
`script/tsconfig.json`, `script/helper/copy-repo-files.ts`,
`script/helper/clean-package-lock.cjs`, `script/helper/mark-crono.ts`,
`script/helper/git-commit.cjs`, `script/helper/project-tasks.mjs` and
`.prettierrc`. The library, component, executor, tests and migration
documentation belong to this repository and must not be moved into shared
organization resources.

The first five files in that list already differ from the local organization
checkout, even after normalizing line endings. These preexisting maintenance
changes need a separate review for synchronization with `.github`.
`project-tasks.mjs` and `.prettierrc` match the local organization resources.
No new shared helper change is required by the engine integration itself.
