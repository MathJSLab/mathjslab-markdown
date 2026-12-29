# Development dependency audit

The development dependency audit on 2026-12-29 UTC reduced the root project's
`npm audit --json` result from **22 affected package entries to zero**.
`npm audit --omit=dev --json` also reports **zero**. The corrections retain
Jest `30.5.2`, jsdom `26.1.0` and the existing public library/component APIs.
They upgrade selected transitive dependencies without downgrading packages.

The evidence directory for this run is recorded in
[`test-results/dev-audit-current.txt`](../test-results/dev-audit-current.txt).
For this run it is `test-results/dev-audit-mVXQmO/`. These local artifacts are
ignored by Git; the analysis and regression tests belong to this repository.
The earlier
[engine migration report](mathjslab-3.0.0-migration.md#dependency-audit)
records the previous audit state and remains a historical record.

The local `final-validation.json` consolidates the audit, test results and
verified preservation of direct dependency ranges, engine files and the
unchanged Git index. No commits or staging changes were made.

## Findings and dependency chains

The baseline contains **five distinct advisories**, propagated to **22 package
entries**: 18 moderate and 4 high. Its 25 affected installation paths all have
`dev: true` in the baseline lockfile. Parent entries such as `jest` represent
dependency propagation rather than additional independent advisories.

| Advisory                                                                             | Baseline affected resolution                    | Severity | Corrected resolution |
| ------------------------------------------------------------------------------------ | ----------------------------------------------- | -------- | -------------------- |
| [Glob cancellation](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)               | `glob@10.5.0` under `test-exclude`              | Moderate | `glob@14.0.9`        |
| [Glob ignore-pattern expansion](https://github.com/advisories/GHSA-qxr8-q827-836c)   | `glob@13.0.7` used by Jest                      | Moderate | `glob@14.0.9`        |
| [Minimatch pattern amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) | Nested `minimatch@9.0.9` and `10.2.6`           | Moderate | `minimatch@11.0.28`  |
| [Minimatch literal escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4)      | Nested `minimatch@9.0.9` and `10.2.6`           | Moderate | `minimatch@11.0.28`  |
| [Parse5 surrogate handling](https://github.com/advisories/GHSA-wp8c-jm64-5g84)       | `parse5@7.3.0` under jsdom and its declarations | High     | `parse5@8.1.1`       |

Glob `13.0.7` already resolves the cancellation advisory but remains covered by
the ignore-pattern advisory. Minimatch `11.0.28` was already present at the
root; the affected copies were nested under the older glob and coverage
dependencies. The four high entries are `parse5`, `jsdom`, `@types/jsdom` and
`jest-environment-jsdom`, all arising from the same parser advisory. The
moderate propagation follows Jest reporters/configuration/runtime and the
`babel-plugin-istanbul` → `test-exclude` coverage chain.

The audit's automatic suggestions included older Jest/environment versions.
Those downgrades were not applied. The affected consumers request older major
ranges for their transitive libraries, so the corrections use explicit, limited
overrides after checking the APIs those consumers actually call.

## Resolution and compatibility

The following overrides are limited to the exact parent versions inspected and
tested in this run. Existing unrelated overrides remain in place.

| Parent scope in `package.json` | Override                               | Installed resolution               |
| ------------------------------ | -------------------------------------- | ---------------------------------- |
| `@jest/reporters@30.5.2`       | `glob: ^14.0.9`                        | `glob@14.0.9`                      |
| `jest-config@30.5.2`           | `glob: ^14.0.9`                        | `glob@14.0.9`                      |
| `jest-runtime@30.5.2`          | `glob: ^14.0.9`                        | `glob@14.0.9`                      |
| `test-exclude@7.0.2`           | `glob: ^14.0.9`, `minimatch: ^11.0.28` | `glob@14.0.9`, `minimatch@11.0.28` |
| `jsdom@26.1.0`                 | `parse5: 8.1.1`                        | `parse5@8.1.1`                     |
| `@types/jsdom@21.1.7`          | `parse5: 8.1.1`                        | `parse5@8.1.1`                     |

The Jest consumers use the named `glob` export and its synchronous file-list
API. Coverage uses named `glob`/`minimatch` exports, synchronous and Promise
file lists, and ordinary include/exclude matching. Those interfaces remain
available in the selected versions. Regression tests resolve the dependencies
from the actual coverage consumer, including nested installations, and compare
file lists, exclusions, negated exclusions, hidden files and Windows path
boundaries before and after the overrides.

Parse5 `8.1.1` is the first published correction for its advisory; no corrected
7.x release was available when checked. Parse5 8 changed to
[ESM-only distribution](https://github.com/inikulin/parse5/releases/tag/v8.0.0).
The npm tarball was inspected with its registry integrity verified. The
`parse`, both `parseFragment` variants, `serialize` and `serializeOuter`
contracts used by jsdom are preserved. `TreeAdapter` adds an optional
`onElementCreated` callback without adding a required adapter operation. The
six `Token.Location` fields used by `@types/jsdom` are unchanged.

The project already supports Node `^22.13.0 || >=24` and npm `>=10`. Node 22.13
supports synchronous
[`require(ESM)` without an extra flag](https://nodejs.org/download/release/v22.13.0/docs/api/modules.html#loading-ecmascript-modules-using-require).
Parse5's module graph loads synchronously in the compatibility tests; its
`entities@9.0.0` dependency requires Node `>=20.19.0`. Glob `14.0.9` supports
Node `18 || 20 || >=22`, and minimatch `11.0.28` supports `20 || >=22`. These
requirements fit the project's existing Node range. The overrides therefore
require no change to the declared runtime support.

The JSDOM regression tests resolve jsdom from `jest-environment-jsdom` and
parse5 from that jsdom installation. They cover native synchronous loading,
parsing and serialization, source locations, nested templates, contextual
fragments, SVG/MathML namespaces and custom elements with shadow templates.
These are normal consumer contract checks; they do not reproduce advisory
payloads. Jsdom and Jest themselves remain at their existing versions.

## Installation scope and preserved work

The working tree started on branch `main` at
`daddb5a2301839789e2294a146d4de1c195925c3` with existing local changes and an
empty staging area. The baseline records the worktree and index hash; the
corrections do not stage files or create commits.

The user had restored `mathjslab` to `file:../mathjslab` before this audit.
That declaration was preserved. `npm ls --all` can traverse the linked
repository's independent development installation and report invalid or
affected packages there. Those external dependencies are outside this root
project's corrected lockfile and were not changed. The zero-finding audit
result refers to this project's root dependency graph, not the linked engine's
development environment.

The engine, its release tarball and receipt were preserved. This maintenance
does not rebuild or claim to patch any engine artifact, including artifacts
created during the earlier migration. The external preservation hashes are
recorded in `engine-preservation.json` in the evidence directory.

The first install retained an old nested `minimatch@10.2.6` resolution. The
intermediate lockfile and installed copy were preserved in the evidence
directory before removing that stale resolution and reinstalling. The final
lockfile resolves the relevant matchers to `11.0.28`; the final audit has no
findings. `package-lock.first-install.json`, `audit-after.json` and
`resolution-after-first-install.log` retain the intermediate state for review.
`lock-changes.json` records the final installation changes.

## Validation and evidence

`npm run test:dependencies` was added to `npm run check`. Its 11 ordinary
consumer checks pass before and after the dependency corrections.

| Check                                              | Status                                                                           | Evidence in this run's directory                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `npm audit --json` before correction               | 22 entries: 18 moderate, 4 high                                                  | `audit-before.json`                                  |
| `npm audit --json` after final resolution          | Passed; zero findings                                                            | `audit-final.json`                                   |
| `npm audit --omit=dev --json`                      | Passed; zero findings                                                            | `audit-runtime-final.json`                           |
| `npm run test:dependencies` before correction      | Passed; 11 tests                                                                 | `compatibility-before.log`                           |
| `npm run test:dependencies` after final resolution | Passed; 11 tests                                                                 | `compatibility-final.log`                            |
| `npm run typecheck`                                | Passed; exit 0                                                                   | `typecheck.log`, `typecheck.log.json`                |
| `npm run lint`                                     | Passed; exit 0                                                                   | `lint.log`, `lint.log.json`                          |
| Full unit suite                                    | Passed; 705 tests in 47 suites                                                   | `test-unit.log`                                      |
| Working-tree distribution suite                    | 27 passed; one existing release-manifest guard rejects `file:../mathjslab`       | `test-distribution.log`                              |
| Distribution with isolated release manifest        | Passed; all 28 tests                                                             | `distribution-release-manifest-final.log`            |
| Babel coverage pipeline                            | Passed; 8 existing Worker executor tests, with executed instrumentation counters | `coverage.log`, `coverage-babel/coverage-final.json` |
| Strict CommonJS/NodeNext declaration consumer      | Passed with `skipLibCheck: false`                                                | `jsdom-types.log`, `jsdom-consumer.cts`              |
| Direct dependency tree                             | Passed; `npm ls --depth=0` exit 0                                                | `dependency-tree.log`                                |

The coverage run instruments only `browserWorkerExecutor.ts`; its 74.24%
statement coverage is a focused pipeline check, not a whole-project coverage
claim. The run exercises Babel/Istanbul and the corrected coverage dependency
chain. The full ordinary suite remains unchanged and passed independently.

The working-tree distribution guard requires the public `^3.0.0` engine range;
the user's existing `file:../mathjslab` declaration therefore fails that
metadata assertion independently of these corrections. It was not relaxed. All
28 distribution tests passed in an isolated validation workspace using the
public range in its copied manifest, the same corrected dependencies and
unchanged built files and fixtures. The root manifest and engine link were
preserved. This does not claim the current development-link manifest passes a
release check or that the previous migration tarball contains these fixes.

## Maintenance ownership

These overrides are a project maintenance responsibility while the parent
packages retain their older dependency ranges. Each parent upgrade must review
its matching override: the exact version scope intentionally prevents silently
imposing the same substitution on a future, uninspected parent. Keep
`test:dependencies` in the validation gate when updating Jest, coverage or
jsdom dependencies.

Remove the corresponding override when the upstream parent adopts corrected
dependencies through its own supported ranges. Reinstall, inspect the root
lockfile, rerun both audits, and rerun the consumer tests plus affected unit,
coverage and distribution checks. Merely deleting an override without verifying
the resulting resolution can reintroduce the old nested packages.

The tests, manifest overrides and this report belong to `mathjslab-markdown`.
They do not require copying the library or component into organization
maintenance resources. No organization synchronization script was run for this
correction.
