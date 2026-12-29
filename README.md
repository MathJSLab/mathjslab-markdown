<p align="center">
    <a href="https://mathjslab.com/" target="_blank" rel="noopener"><img src="https://mathjslab.com/images/mathjslab-logo.svg" alt="logo" width="210" height="210" /></a>
</p>

# [mathjslab-markdown - MathJSLab Markdown Engine](https://mathjslab.com/)

[![NPM Version](https://img.shields.io/npm/v/mathjslab-markdown)](https://www.npmjs.com/package/mathjslab-markdown)
[![NPM Last Update](https://img.shields.io/npm/last-update/mathjslab-markdown)](https://www.npmjs.com/package/mathjslab-markdown)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fmathjslab.com%2F)](https://mathjslab.com/)
[![GitHub Created At](https://img.shields.io/github/created-at/MathJSLab/mathjslab-markdown)](https://github.com/MathJSLab/mathjslab-markdown)
[![MIT License](https://img.shields.io/npm/l/mathjslab-markdown)](https://github.com/MathJSLab/mathjslab-markdown/blob/main/LICENSE)
[![NPM Downloads](https://img.shields.io/npm/d18m/mathjslab-markdown)](https://www.npmjs.com/package/mathjslab-markdown)
[![NPM Downloads per week](https://img.shields.io/npm/dw/mathjslab-markdown)](https://www.npmjs.com/package/mathjslab-markdown)
[![jsDelivr hits (npm)](https://img.shields.io/jsdelivr/npm/hy/mathjslab-markdown)](https://www.jsdelivr.com/package/npm/mathjslab-markdown)
[![NPM Unpacked Size](https://img.shields.io/npm/unpacked-size/mathjslab-markdown)](https://www.npmjs.com/package/mathjslab-markdown)

> A reusable Markdown engine, educational extensions and optional
> `<markdown-document>` Web Component from the
> [MathJSLab project](https://mathjslab.com/).

[Repository](https://github.com/MathJSLab/mathjslab-markdown) ·
[Issues](https://github.com/MathJSLab/mathjslab-markdown/issues) ·
[Release notes](CHANGES.md) · [Contributing](CONTRIBUTING.md)

## Turn your ideas into digital teaching resources

Creating high-quality digital teaching resources should not require advanced
programming skills or mastery of complex tools.

With our **Markdown engine**, teachers can transform simple text into rich,
interactive, and visually engaging educational content. Mathematical equations,
chemical formulas, molecular structures, charts, diagrams, flowcharts, maps,
and images can all be incorporated using a simple and accessible language.

**Less time learning tools, more time teaching!**

Technology evolves, but knowledge should not be tied to it. Great teaching
resources deserve to outlast generations of tools and platforms, preserving
their essence and the freedom to be edited, updated, and reused for years to
come.

Our goal is to lower technological barriers and empower educators, allowing
teachers to focus their efforts on what truly matters: **the knowledge they
want to share and the learning experiences they wish to provide.**

**Because technology should serve education, not limit the future of
knowledge.**

## Installation and use

To install use

```shell
npm install mathjslab-markdown
```

Rendering requires a browser DOM. Importing the core neither registers a
component nor loads optional educational renderers.

```ts
import { createMarkdownEnginePreset } from "mathjslab-markdown";
import { MarkdownDocumentElement } from "mathjslab-markdown/component";
import "mathjslab-markdown/component/register";

const viewer =
    document.querySelector<MarkdownDocumentElement>("markdown-document");
if (!viewer) throw new Error("Missing markdown-document element");
const engine = createMarkdownEnginePreset("safe-remote");
viewer.engine = engine;
await viewer.load("/docs/intro.md");
// Disconnecting the component releases its session; the host owns this engine.
// await engine.dispose() when the host finishes using it.
```

For containers managed directly by the host:

```ts
const session = await engine.renderDocument("# Lesson", container, {
    sourceUrl: new URL("/docs/lesson.md", location.href),
});
try {
    await session.update("# Updated lesson");
} finally {
    await session.dispose();
}
```

The presets separate syntax, security and capabilities. Use `safe-remote` for
untrusted documents; enable `trusted-local` only for content controlled by the
host. Educational renderers are optional dependencies loaded on demand.
Consumers that install with `--omit=optional` must install the renderers they
choose to enable. Source ESM uses a bundler CSS inline query for maps.

## Public entry points

| Import                                  | Purpose                                        |
| --------------------------------------- | ---------------------------------------------- |
| `mathjslab-markdown`                    | Engine, documents, navigation and presets      |
| `mathjslab-markdown/component`          | Component class and mounting helpers           |
| `mathjslab-markdown/component/register` | Explicit custom element registration           |
| `mathjslab-markdown/extensions`         | Educational extensions and manifests           |
| `mathjslab-markdown/mathjslab`          | Optional MathJSLab execution integration       |
| `mathjslab-markdown/mathjslab/worker`   | Worker transport and protocol                  |
| `mathjslab-markdown/hdl`                | Browser-safe HDL backend client                |
| `mathjslab-markdown/hdl/node`           | Optional native HDL adapters and HTTP handler  |
| `mathjslab-markdown/browser`            | Aggregate browser entry point                  |
| `mathjslab-markdown/bundles/*`          | Standalone browser bundles and assets          |
| `mathjslab-markdown/compat/*`           | Compatibility modules for application adapters |

The MathJSLab integration targets the `mathjslab` dependency (`^3.0.0`). It
receives executors, Workers and renderers from the host; the core engine has no
dependency on `mathjslab-app` or Plotly. Standalone bundles share a runtime:
deploy the entire `dist/browser` tree, including its chunks and assets.

Hosts enabling the MathJSLab adapter must deploy matching MathJSLab 3.0.0
runtime and Worker assets from the published npm package. The
[migration and validation record](doc/mathjslab-3.0.0-migration.md) preserves
the earlier validation against the local release candidate. The
[integration guide](doc/integration.md#numeric-sessions-in-the-browser-worker-adapter)
documents numeric defaults, live backend conversion, reset and Worker recovery.

The [browser HDL executor](doc/extensions/hdl-troubleshooting.md) runs real
Icarus simulation and YoWASP synthesis in isolated Workers with self-hosted
Wasm assets. Application authorization is explicit in development and static
production. GHDL now provides real VHDL-2008 synthesis, including tested
IEEE.NUMERIC_STD sources. NVC now provides VHDL-2008 simulation and interactive
replay in Workers. NVC and the source-built Icarus port include complete
sources and verified matching artifacts across independent Windows build roots.
GHDL has matching clean Linux reconstructions with an immutable Ubuntu base, a
complete package-version lock and verified package hashes. See the
[browser report](doc/hdl-browser-results.md) and
[reconstruction workflow](doc/hdl-github-actions.md) for evidence and scope.

HDL and MathJSLab use shared
[execution sessions and scheduling](doc/execution-scheduling.md), with
configurable concurrency, bounded queues and asynchronous cleanup.

See the
[documentation index](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/README.md),
[public API](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/public-api.md),
[integration guide](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/integration.md),
[lifecycle](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/lifecycle.md),
and
[security and resource policy](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/security-and-resources.md).

## Teaching examples

The optional `citations` feature formats citations and embedded BibTeX/CSL JSON
bibliographies. See the [authoring guide](doc/extensions/citations.md) and
[English lesson](example/en/citacoes-e-bibliografia.md).

The optional `tikz` extension compiles TikZ and CircuiTikZ diagrams locally.
See the [TikZ integration guide](doc/extensions/tikz.md) and
[English circuit lesson](example/en/circuitos-eletricos.md).

The optional `geometry` extension adds declarative dynamic constructions using
JSXGraph. See the [geometry guide](doc/extensions/geometry.md) and
[English geometry lesson](example/en/geometria-dinamica.md).

The optional `wavedrom` extension renders digital timing diagrams from JSON or
JSON5. See the [WaveDrom guide](doc/extensions/wavedrom.md) and
[English timing lesson](example/en/diagramas-temporais.md).

The optional `didactic` and `cross-references` extensions add teaching blocks,
collapsible solutions, captions and numbered document references. See the
[authoring guide](doc/extensions/didactic-and-references.md) and
[English example](example/en/blocos-didaticos.md).

The
[example directory](https://github.com/MathJSLab/mathjslab-markdown/tree/main/example)
contains teaching notes organized by language. The
[Brazilian Portuguese](https://github.com/MathJSLab/mathjslab-markdown/blob/main/example/pt/README.md),
[English](https://github.com/MathJSLab/mathjslab-markdown/blob/main/example/en/README.md)
and
[Spanish](https://github.com/MathJSLab/mathjslab-markdown/blob/main/example/es/README.md)
collections each provide 104 lessons covering all package extensions, with at
least four distinct notes per extension and language, along with explanations,
exercises and commented answers. Topics include mathematics, chemistry, music,
geography, history, biology, physics, statistics, geometry and computing. The
312 notes include ABC, MusicXML and MEI scores, SMILES and XYZ/SDF molecules,
OBJ/STL solids, Mermaid and Graphviz diagrams, GeoJSON/TopoJSON maps, Vega and
Vega-Lite charts and MathJSLab calculations, plus teaching blocks, numbered
references, WaveDrom diagrams, dynamic geometry, TikZ/CircuiTikZ and CSL
bibliographies.

Each note identifies the extensions it uses. View the examples with those
extensions enabled in a host application; ordinary Markdown viewers may display
rich fences as source code. The collections include local resources and are
available in the repository and in the npm package under `example/`, together
with their local resources. General documentation remains in the repository.
Additional languages can be added under `example/`.

## Development

Use Node.js 24 or newer and npm 10 or newer for development and the full
renderer build. The optional 3Dmol 3 renderer requires Node.js 24; the core
package's runtime range remains `^22.13.0 || >=24`. The release manifest
targets the published `mathjslab@^3.0.0`; use `npm ci` to install the locked
registry dependencies. The [migration record](doc/mathjslab-3.0.0-migration.md)
documents the earlier local candidate validation. Temporary validation paths do
not belong in the release manifest or lockfile. For dependency maintenance on
the development toolchain, use Node.js `^24.15.0 || >=26.0.0` to satisfy
`npm-check-updates` as well.

```shell
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm test
npm run build
```

The project uses `script/` and `script/helper/`, following the `mathjslab`
convention. Common helpers handle lockfile cleanup, repository synchronization,
commit messages and build timing. `build:script` compiles these helpers using
`script/tsconfig.json` before the production build. `build:types` emits ESM and
declarations; `build:browser` builds all browser entries together to preserve
shared runtime identity. `build:dev` builds for development; `build` performs a
clean production build.

The production Webpack loader uses TypeScript 7 through the
`@typescript/native` package alias. Declaration generation, source checks, Jest
and ESLint retain the TypeScript 6 compatibility package; build/check scripts
call its `tsc6` executable explicitly. Use the project scripts to select the
intended compiler when both packages are installed. Browser compilation
disables declaration emission; `build:types` remains authoritative for the
package's public declarations.

| Command                               | Purpose                                            |
| ------------------------------------- | -------------------------------------------------- |
| `npm run typecheck`                   | Check source types without emitting files          |
| `npm test`                            | Run reusable Markdown regressions                  |
| `npm run test:visual`                 | Compare visual fixtures against platform baselines |
| `npm run test:distribution`           | Check emitted package exports                      |
| `npm run verify:package`              | Inspect the npm file list, exports and imports     |
| `npm run pack:dry-run`                | Inspect existing build contents without packaging  |
| `npm run clean:results`               | Remove temporary results and measurements          |
| `npm run clone:copy:clean:repository` | Fetch shared files from the organization           |

Until the organization changes are pushed, synchronize from the local checkout:

```shell
npm run copy:repository -- ../mathjslab-github
```

Shared files are configured by `copy.repo.config.json`; their canonical
resources live in the organization repository. Generated reports, measurements,
clone directories and test results are ignored and are not part of the npm
package.

## Release preparation

Use the package's `latest` npm dist-tag for the current published release. See
[CHANGES.md](CHANGES.md) and the [publishing record](doc/npm-publishing.md) for
release status and validation.

Use separate maintenance, validation and publication steps:

```shell
npm run deps:check
npm run deps:update
npm run release:prepare
```

`deps:check` checks all dependency groups against the npm `latest` tags,
including MathJSLab and the TypeScript package alias. `deps:update` updates the
manifest, installs dependencies and refreshes transitive dependencies within
their declared ranges. Keep and review `package-lock.json`; use `npm ci` to
reproduce the resolved installation. The 3Dmol compatibility recipe and HDL
toolchains remain separately pinned and require their own compatibility and
reproduction review when upgraded. `repo:sync` explicitly synchronizes shared
organization files and is independent of dependency updates.

The [current dependency audit](doc/development-dependency-audit.md) records the
scoped development dependency fixes and their compatibility checks. Review
these before changing toolchain versions through `npm audit fix --force`.

`check` runs lint, type checking, unit tests, HDL CI helper tests and the
dependency compatibility checks in `test:dependencies`. `release:prepare` first
checks HDL release evidence and runs `check`, then builds and verifies the
production distribution, then preserves the npm archive and receipt. Standalone
`release:pack` requires the same release gates. The existing `prepack` hook
still performs the same build and distribution checks for direct `npm pack`
invocations. `pack:dry-run` only inspects an existing build. `format:check`
checks formatting; `format` explicitly rewrites it.

For browser validation, install Playwright engines with
`npx playwright-core install chromium firefox webkit`, then run
`npm run release:validate`. This prepares the archive and runs the Markdown
browser suites and HDL browser integration. HDL uses local Chrome by default;
set `HDL_BROWSER` to another Chromium executable when needed. Browser tests run
sequentially; Linux molecular tests may require the display setup used in
`.github/workflows/markdown-release.yml`. Real native HDL tools and the
remaining specialized HDL suites are available through the individual
`test:hdl:*` scripts. The workflow also validates the archive in the host
application.

The Markdown browser runners use Playwright-managed engines by default. Set
`MATHJSLAB_BROWSER_EXECUTABLE` to use an installed Chromium/Chrome executable;
Firefox and WebKit continue to use their managed engines. The runners log the
browser version and executable selection so results identify the actual
environment.

After validation, choose an unused package version and update the release
notes:

```shell
npm version patch --no-git-tag-version
npm run release:validate
npm run release:resume
```

`release:publish` and `npm:publish` now alias `release:stage`. They submit the
preserved, validated tarball with official npm Staged Publishing and stop while
it awaits human 2FA approval on npmjs.com. They do not publish directly. After
approval on a physical device, run `npm run release:complete` to verify the
exact version, integrity and dist-tag before continuing the release. Staging
requires npm >=11.15.0 and a compatible Node >=22.14.0; the installed npm CLI
may require a newer Node version. Use `npm run release:stage -- --dry-run` for
a registry read/simulation without submission. Use the existing shared Stage
Only credential. Windows registry commands load it automatically from DPAPI,
using the same setup as the core. `npm run release:resume` also waits for human
approval and then verifies the publication without rebuilding. See
[local npm staged publishing](https://github.com/MathJSLab/mathjslab-markdown/blob/main/doc/npm-publishing.md)
for credential isolation, artifact preservation, interrupted-release recovery
and validation limits. Do not rerun preparation or clean saved results while
approval is pending.

Review, commit, push and tag the release separately. `do:all` now follows the
core: `release:prepare` then `release:resume`. It can submit a stage and must
only be run when that upload is authorized. `release:prepare` alone remains
local preparation. Neither route commits, pushes or changes account settings.
`update` aliases `deps:update`. The combined `git:all:npm:publish` command has
been removed. The package includes the production distribution, package
metadata, README, release notes, contributor resources, license and the
complete teaching example catalogue. Documentation remains available in the
repository.

Publish the compatible `mathjslab` version before consumers enable its
integration. Run publication commands only when deliberately releasing.

`npm run test:candidate` runs the complete package, browser, MathJSLab Worker
and HDL browser gates, then packs the verified distribution without rebuilding
it. The command fingerprints tracked and untracked source files, reports any
changes, and never formats or fixes them. Reports and the archive are saved in
`test-results/candidate-*`. Use a matching installed core distribution and set
`MATHJSLAB_BROWSER_EXECUTABLE`, `HDL_BROWSER` and `PLAYWRIGHT_BROWSERS_PATH`
when browsers are outside the default paths. Validate the resulting archive in
an isolated consumer before publishing that exact archive.

## License

> [MIT License](https://opensource.org/license/mit)
>
> Copyright &copy; 2016-2026 [Sergio Lindau](mailto:sergiolindau@gmail.com),
> [mathjslab.com](https://mathjslab.com/).
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in
> all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.
