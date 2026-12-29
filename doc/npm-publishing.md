# Local npm staged publishing

Prepare and submit locally, then confirm publication after the maintainer
approves on npmjs.com with 2FA. Submission success means awaiting approval, not
a publicly installable version. There is no polling, direct-publish fallback,
automated approval, rejection, Git write or security-setting change.

## Patch preparation: 0.13.1 (2026-12-29)

The maintainer requested a README maintenance patch and publication on npm and
GitHub. README now uses the `latest` dist-tag without fixed versions of this
package, and removes the unavailable SourceRank and minimized/gzipped size
badges. Dependency versions, resolutions and public runtime interfaces are
unchanged from 0.13.0.

`npm run release:prepare` passed the HDL release evidence gates, 35 publishing
tests, lint, types, 705 unit tests, 7 HDL CI tests, 11 dependency compatibility
tests, production build, 28 distribution tests and package verification of
1,364 files. The build retains the same four known renderer/size warnings. The
isolated `verify:consumer` check passed imports, declarations, optional
renderer fallbacks and six local/Worker runtime tests against the public
MathJSLab engine. Broader browser suites were not repeated for this README and
metadata patch.

The preserved candidate is
`test-results/npm-release/mathjslab-markdown-0.13.1/mathjslab-markdown-0.13.1.tgz`,
with its original `release.json`. The 49,530,545-byte archive has SHA-256
`9e63b1ea2b5aa1b8d1e87e3834f92eedfbbaf9fb0db004f5a453bfe61d78db0d`. Preparation
logs, baseline and validation records are under
`test-results/release-0.13.1-1euono/`.

GitHub publication uses a separate checkout inside that evidence directory to
preserve both the original index bytes and their meaning against the original
HEAD. The source snapshot includes the previously uncommitted MathJSLab 3
integration, dependency fixes, release tooling and educational examples already
present in the validated package. The release commit and annotated tag
`v0.13.1` are prepared there; the original working branch and staging remain
intact. The GitHub release carries the same tarball and receipt.

See the
[GitHub release](https://github.com/MathJSLab/mathjslab-markdown/releases/tag/v0.13.1)
for publication status and the npm stage identifier. Local command results and
final preservation checks are recorded in `staging.json`,
`github-published.json` and `final.json` in the evidence directory. npm remains
subject to maintainer review and 2FA approval through Staged Packages; after
approval, run `npm run release:complete` to verify version, integrity and tag.

## Current preparation: 0.13.0

Version 0.13.0 was prepared locally on 2026-12-29 with the MathJSLab 3.0.0
migration, dependency refresh and compatible development audit fixes described
in [CHANGES.md](../CHANGES.md). Registry reads at this checkpoint confirmed
`mathjslab-markdown@0.12.0` as `latest`, no public 0.13.0, and the published
`mathjslab@3.0.0` artifact matching the current lockfile integrity. Normal
installation now uses the public engine package; the preserved local engine
candidate remains historical migration evidence.

This preparation did not submit or publish a package. Preserve the earlier
0.12.0 artifact, receipt and submission records below; they describe a separate
release. The new candidate is ready for review and a separately authorized
staged submission.

The following checks passed with Node 26.12.1 and npm 12.2.0:

- `npm run release:prepare`: HDL source/reproduction gates, 35 publishing
  tests, lint, types, 705 unit tests in 47 suites, 7 HDL CI tests, 11
  dependency compatibility tests, production build, 28 distribution tests and
  package verification of 1,364 files. The build retained four known warnings:
  ELK's strict-mode `arguments.callee`, SAX's optional `stream` import, asset
  size and entry-point size. No new runtime changes were made in this
  preparation.
- `npm run test:browser:mathjslab`: real module Worker, arrays/cells/pages,
  decimal MathML, Web Component lifecycle, isolation, cancellation, timeout,
  recovery and plots. This run explicitly used installed Chrome
  `159.0.8154.113`; it did not replace the managed Chromium reference.
- `npm run verify:consumer -- test-results/npm-release/mathjslab-markdown-0.13.0/mathjslab-markdown-0.13.0.tgz`:
  isolated installation with optional renderers omitted and the public npm
  engine; imports, public declarations, optional-renderer fallbacks and all six
  local/Worker runtime tests passed.
- `npm audit --json`: zero vulnerabilities. Formatting and whitespace checks
  passed. No dependency range, resolution, override or public interface changed
  during this version preparation.

The immutable candidate and receipt are:

```text
test-results/npm-release/mathjslab-markdown-0.13.0/mathjslab-markdown-0.13.0.tgz
test-results/npm-release/mathjslab-markdown-0.13.0/release.json
```

The archive contains 49,530,541 bytes, has SHA-256
`254e5f034cbcdc2725642b7439103c05ee356e74327c01796417f21541a8896a`, and is
byte-identical to the root archive. The receipt binds its SHA-512 integrity,
SHA-1 and intended `latest` tag. Logs, the pre-edit baseline and the final
integrity/preservation report are under `test-results/release-0.13.0-MdO7OM/`
(`validation.json`). The Git index, branch, HEAD, preexisting 0.12.0 candidate
and engine files were preserved. The current preserved engine tarball and
receipt match the public npm artifact's integrity; the installation no longer
needs a local path.

The broader multi-browser, visual and HDL-browser suites were not repeated for
this metadata/documentation/workflow preparation. Their earlier results remain
historical evidence, and the release workflow now selects Node 24 for the full
renderer build. No shared organization helper was synchronized or changed in
this preparation; prior synchronization notes remain in the
[migration record](mathjslab-3.0.0-migration.md). At the preparation
checkpoint, publication, staged submission, Git commits and pushes remained
pending.

## Staged submission of 0.13.0 (2026-12-29)

The maintainer explicitly authorized submission of the validated 0.13.0 tarball
through Staged Publishing. `npm run release:stage` used the existing Windows
Stage Only credential adapter, reconciled public metadata and pending stages,
and submitted the preserved archive without rebuilding or repacking.

The command succeeded at 05:55:29 UTC (02:55:29 -03:00). npm confirmed stage
`7577175e-3608-4090-93f0-99fada7f1038` for `mathjslab-markdown@0.13.0`,
intended tag `latest`, with the exact preserved SHA-512 integrity. At that
checkpoint the package was awaiting human review and 2FA approval in npm's
Staged Packages tab; submission alone did not establish public availability.

The adapter restored its prior environment and preserved the saved credential
and original npm configuration. The Git index remains byte-identical
(`b5140025631fb66780f89ab59a206eafba33c4e16d0c64b6c0f1e9630d489e5c`), with
staging empty. Branch, HEAD, the engine and both preserved release candidates
are unchanged. The command log and integrity/preservation record are
`test-results/release-0.13.0-MdO7OM/release-stage.log` and `staging.json`.

After approving this stage on npmjs.com, run `npm run release:complete` to
verify the published version, SHA-512, SHA-1 and intended dist-tag against the
receipt. No approval, completion, Git commit or push was performed in this
submission step. Preserve the tarball, receipt and submission marker while
approval is pending.

## Confirmed publication of 0.13.0 (2026-12-29)

After the maintainer reported approving the stage on npmjs.com, the explicitly
requested `npm run release:complete` succeeded at 06:08:47 UTC (03:08:47
-03:00). It confirmed the public
[`mathjslab-markdown@0.13.0`](https://www.npmjs.com/package/mathjslab-markdown/v/0.13.0)
and `latest=0.13.0`. The registry's SHA-512 integrity and SHA-1 shasum match
the preserved receipt exactly:

```text
SHA-512: sha512-pMQSzLS1mFu5BAQu9E4Dl6jkKczmoLgZd3uIhhQGQ7c8ilDgJcRQKT0EePiOvo/V6l7yosUT9C+kwsxLplyydw==
SHA-1:   a248344fa87e1e83699ad4da148987fa2b21698b
SHA-256: 254e5f034cbcdc2725642b7439103c05ee356e74327c01796417f21541a8896a
```

SHA-256 was recomputed from the preserved 49,530,541-byte local archive;
completion compared registry metadata against the receipt's SHA-512 and SHA-1.
No second upload, rebuild or dist-tag write was performed.

The Git index remains byte-identical, with staging empty. Branch `main`, HEAD
`daddb5a2301839789e2294a146d4de1c195925c3`, the tarball, receipt, engine and
earlier 0.12.0 candidate are unchanged. The credential adapter restored its
prior environment and preserved the saved credential and original npm
configuration. No Git commit or push was performed.

The completion log and confirmation/preservation record are
`test-results/release-0.13.0-MdO7OM/release-complete.log` and
`test-results/release-0.13.0-MdO7OM/completion.json`. Preserve these records
alongside the original preparation, staging evidence, tarball and receipt.

## Requirements and account validation

Staged publishing requires npm >=11.15.0 and Node >=22.14.0, also satisfying
the installed CLI's Node engines. The audited npm 12.2.0 requires
`^22.22.2 || ^24.15.0 || >=26.0.0`; the installed Node 26.12.1 satisfies it.
These are staging/completion requirements, separate from consumer engines.
Local preparation/packing retains the project's npm >=10 compatibility. The
full renderer build and release validation workflow use Node 24 or newer,
following the 3Dmol 3 requirement; validation does not submit a package. On
older npm, only the official staging CLI smoke test is explicitly skipped;
packing and simulated workflow tests still run. Actual staging always enforces
the newer CLI/Node requirements. Scripts use the invoking npm CLI through
`npm_execpath` because the VM has multiple npm installations.

The initial audit found local and published version 0.11.0, `latest=0.11.0`,
and `sergiolindau` as the authenticated user and public maintainer. The
maintainer subsequently approved preparing 0.12.0 and its release notes on
2026-12-21. The preparation and subsequent staging records below preserve that
release's history. A successful identity check alone does not validate a
token's write permission or an actual 2FA challenge.

The core's first staged release, `mathjslab@2.11.0`, was published and
independently verified on 2026-12-20. The reference commits are `fd96f60`
(session automation), `1192268` (release preparation) and `e06523a`
(publication record). The current source and
`../mathjslab/doc/first-staged-release-2.11.0.md` were inspected read-only. The
working approval setup is Chrome on DESKTOP-01 (Debian), reached through RDP,
using the maintainer's passkey and PIN. VM-01 performs the upload. That
account/device validation is reused; no Bluetooth, vTPM or ESXi change or
repeated account administration is required for this adaptation. Each actual
release still needs its own explicit authorization and human approval.

Do not send passwords, tokens, OTPs or recovery codes through chat or command
arguments. Recovery codes are for account recovery: using one starts a 72-hour
security hold that prevents publication, token creation and sensitive changes.
An existing browser session or successful `npm whoami` alone is not 2FA proof.

The VM submits with its package token. The maintainer opens the Staged Packages
tab directly on a physical device, reviews the package/version/tag/artifact,
and approves with 2FA there. This avoids Bluetooth-dependent cross-device
authentication in the VM. Malware scanning can delay approval availability.

## Stage-only token and Windows configuration

Use the **existing shared Stage Only token** already stored on VM-01. The
maintainer configured it for `mathjslab` and `mathjslab-markdown`. Do not
create another token, replace storage or alter account/package policy by
default. This deliberately supersedes the initial per-package-token proposal.
The shared two-package grant has already been used for the core's release; its
rotation or revocation affects both packages and must be coordinated.

The locations match the core:

- Protected SecureString: `%LOCALAPPDATA%\MathJSLab\npm-stage\token.clixml`.
- Separate config: `%USERPROFILE%\.npmrc-stage`.

The separate file contains exactly:

```ini
registry=https://registry.npmjs.org/
//registry.npmjs.org/:_authToken=${NPM_TOKEN}
```

The original user `.npmrc`, the encrypted token, its ACL and the separate
config are left intact. `script/npm-stage-session.ps1` implements the same
`Save`, `Enter`, `Leave` and `Status` protocol as the core. Windows DPAPI binds
the stored SecureString to the Windows user and machine; run as the maintainer
who saved it. A different sandbox/service identity cannot decrypt or read that
user-only storage. Do not copy it to Debian or expose its contents.

For Windows `release:stage`, `release:resume` and `release:complete`, the Node
entry point automatically starts `script/npm-stage-run.ps1` in a child
PowerShell 7 process. It enters the saved session, passes the credential only
through the process environment, runs the Node command, restores the prior
values and propagates success/failure. No token prompt is required. Missing,
corrupt or inaccessible storage stops the operation; it never falls back to the
original user's npm token. Package scripts remain Node/npm commands.

The session selects only `NPM_TOKEN`, `NPM_CONFIG_USERCONFIG` and
`NODE_USE_SYSTEM_CA=1`. The bridge's internal recursion marker is also
restored. No PowerShell profile or persistent environment is changed. The
wrapper additionally checks the external placeholder config and rejects project
authentication or npm authentication overrides. On other platforms there is no
DPAPI adapter; explicitly configure the isolated npmrc/token convention before
registry commands. This package retains that stricter credential-selection
check instead of silently using arbitrary default npm credentials.

For optional manual diagnostics, execute in the current PowerShell terminal:

```powershell
.\script\npm-stage-session.ps1 -Action Enter
try {
    npm whoami --fetch-retries=0 --fetch-timeout=15000 --logs-max=0
    npm stage list mathjslab-markdown --json --fetch-retries=0 --fetch-timeout=15000 --logs-max=0
} finally {
    .\script\npm-stage-session.ps1 -Action Leave
}
```

Do not run Enter through `npm run` or in another terminal expecting it to
populate the parent shell. Repeated Enter preserves the first snapshot for
Leave. Status exposes only presence/session flags. Environment restoration
preserves both original values and originally absent variables, including on
PowerShell 7.6, where passing null to a typed environment setter can produce an
empty string. Neither Enter nor Leave modifies credential files or ACLs.

Save and Replace exist only for separately authorized initial setup or
rotation. This migration did not invoke either operation on real storage.
During a coordinated renewal, validate the replacement for both packages, then
deliberately use `-Action Save -FromEnvironment -Replace` in a session that
already selects the separate config. Retain the old credential until all
consumers and the replacement are validated. The helper performs no npm
revocation or administrative account operation. Do not introduce a new
package-specific credential/file without an explicit change of that decision.

A Stage Only token cannot publish new versions directly, but can still move
dist-tags and deprecate versions. The maintainer's token grant and successful
core release establish the shared setup; a successful stage-list query only
proves authentication and staging read access for Markdown, not its upload
permission or approval of a future Markdown release. The current query returned
`sergiolindau` and an empty Markdown stage list. Real upload and approval for
this package remain pending.

DPAPI/ACLs do not protect against processes running as the same Windows user.
The decrypted value exists in the child environment while loaded. Do not print
it, dump the environment, pass it as a command argument or persist it using
`setx`. Preserve recovery material in the maintainer's secure vault. Keep TLS
checking enabled: the Windows system CA store is selected only for the release
session. No certificate-validation bypass is used.

Run `npm run test:stage-session` for isolated Windows tests with fake
credentials and temporary storage. They cover DPAPI, user-only ACLs,
replacement, cross-process loading, environment restoration and adapter
success/failure; they do not read the real token or execute npm registry
commands. The helper never weakens execution policy. Keep PowerShell optional
for non-Windows validation workflows.

## Preparation, submission and approval

With an intentionally chosen unused version and reviewed release notes:

```shell
npm run release:prepare
# Optional broader browser validation, which also prepares the package:
# npm run release:validate
```

`release:check` includes HDL evidence, the isolated publishing suite, lint,
types, unit tests and HDL CI checks. `release:prepare` runs that gate, the
production build, distribution verification and the internal pack helper.
Standalone `release:pack` runs the full `release:check` gate and distribution
verification before packing the existing build with lifecycle scripts disabled.
It does not rebuild or independently run the broader browser suites. This
preserves the unit/HDL gates even when packing is invoked separately. The
preparation command runs each gate once. For a prerelease or deliberate
non-latest version, use `npm run release:pack -- --tag beta` after the required
checks/build instead of the default preparation command.

Preparation does not update dependencies, synchronize organization files,
format source, bump versions, commit, push or submit. The existing `prepack`
and `prepublishOnly` remain unchanged for direct local npm pack/publish
invocations. The supported release scripts explicitly perform their gates and
pack once without invoking the hooks again.

The immutable candidate is kept under
`test-results/npm-release/mathjslab-markdown-VERSION/`, with a small
`release.json` binding name, version, registry, dist-tag, SHA-512 integrity and
npm shasum. A byte-identical root `.tgz` is also produced for the existing
validation workflow and consumer checks. Staging always uses the saved copy,
not the root archive or current `dist/`. These local artifacts are ignored by
Git and excluded from the package. Never edit the receipt or run concurrent
release processes.

Packing refuses to replace an existing candidate directory. If an abandoned
candidate must be replaced, inspect and archive its directory first; never
discard a candidate with uncertain submission status. Do not run
`clean:results`/`clean:all` while a release is awaiting approval: they delete
the saved release state. `clean:build` does not delete it.

```shell
npm run release:stage -- --dry-run
# Only after explicit authorization for a registry write:
npm run release:stage
```

`npm:publish` and `release:publish` are aliases for `release:stage`; arbitrary
archive arguments and unrecognized options are rejected. These aliases invoke
the same Node entry point directly so npm does not swallow forwarded
`--dry-run` arguments in a nested `npm run`. An inherited npm dry-run setting
also forces simulation. The scripts never fall back to direct `npm publish`.
`do:all` now matches the core: preparation followed by interactive
`release:resume`. It can upload and therefore needs explicit staging
authorization. Use `release:prepare` alone for the local-only checkpoint.

Staging reconciles public metadata and pending stages before uploading. It
requires the saved artifact/tag to match any existing stage. Before a new
submission it also checks the authenticated identity is `sergiolindau`. If the
version is already public, it verifies the saved integrity and tag and performs
no upload; a different existing artifact fails. Stable `latest` cannot move
backwards and prereleases require an explicit alternate tag. No dist-tag is
repaired silently.

Submission uses official `npm stage publish <saved-tarball> --access=public`
with the saved tag and `--ignore-scripts`. Success reports awaiting human
approval. Approve on npmjs.com using the physical device. The tag is immutable
within the stage; changing it requires deliberate human rejection and a new
candidate/submission. Neither rejection nor approval is automated here.

## Completion and interrupted releases

For an already prepared candidate, only after upload is authorized:

```shell
npm run release:resume
```

On Windows this loads the saved credential automatically, reconciles/submits
the preserved tarball, and waits for approval on DESKTOP-01. Press ENTER in the
waiting VM terminal after approving in Chrome with passkey/PIN. ENTER requests
a verification pass; it never approves anything. An early ENTER, EOF, Ctrl+C,
failed upload or pending/rejected version stops completion. Resume refuses a
noninteractive terminal before staging; its dry-run does not wait for approval.
If already published with matching metadata, it returns without another upload
or approval prompt. There is no polling. Do not rerun preparation to resume an
interrupted release.

After human approval:

```shell
npm run release:complete
```

Completion performs one verification pass and succeeds only for the exact local
version, preserved SHA-512 and SHA-1 digests, and intended dist-tag. A pending
stage returns failure, as do missing or mismatched publication metadata. Run
any future publication-dependent work only after completion succeeds. Git and
GitHub operations still require separate authorization.

Re-running staging reports an existing matching stage without uploading again.
A submission-attempt marker is saved before an actual upload. If delivery was
interrupted or the stage disappeared, the script refuses automatic
retransmission. An empty pending list does not distinguish rejection from
removal or uncertain delivery. Inspect the website and, only after resolving
that outcome and authorizing another upload, run
`npm run release:stage -- --retry`. It reuses the same tarball and reconciles
again. There is no polling or automatic retry.

E401/E403, expired token, TLS/network errors, invalid JSON and unrecognized
metadata stop the process. Transport errors show sanitized codes, not raw npm
output. An E404 is treated as absence only for the explicit public metadata
lookup; it is not proof that credentials have publishing permission. Inspect
the selected config, account/package access, token expiry and Windows CA trust.
Never print token values or weaken account security to resolve an error.

For renewal, coordinate the existing shared token for both packages. Validate
its authorized replacement before updating the shared DPAPI entry, and record
its expiration securely. Revocation or package-policy changes require separate
authorization; do not rotate either package independently by accident.

## Lifecycle behavior and validation boundary

The installed npm 12.2.0 stage command inherits publish's directory lifecycle:
`prepublishOnly`, `prepack`, `prepare`, `postpack`, `publish`, `postpublish`
run during submission, before human approval. Approval does not later run local
hooks. Therefore future post-publication work must follow `release:complete`,
never rely on `postpublish`. The wrapper accepts only the reviewed existing
`prepack`/`prepublishOnly` definitions and refuses newly introduced lifecycle
hooks until reviewed.

Official pack/publish/stage-publish support dry-run, but directory dry-runs can
still run local lifecycle scripts. Use `--ignore-scripts` to inspect a built
artifact without those effects. This wrapper's staging dry-run uses the saved
tarball and writes no registry data or attempt marker. It may still perform
authenticated reads, and does not prove that the token can upload or that 2FA
approval works. List/view are registry reads; download writes a local file;
approve/reject are protected registry mutations and are not called here.

## Coordination with the core and npm 12 installation policies

The independent wrapper follows the core's command names, external npmrc plus
session `NPM_TOKEN`, immutable receipt, one-shot reconciliation and deliberate
retry. It adds checks for this package's `dist/source`, declarations, browser
assets and wildcard exports, retains its existing preparation hooks, and keeps
the historical root archive. Standalone packing also requires the full release
gate, while packing itself does not require the staging CLI. Explicit
credential selection and maintainer identity are checked before submission.
Direct alias entry points preserve dry-run argument forwarding. Both projects
now have automatic Windows credential loading and an interactive
`release:resume`; `do:all` prepares and resumes. No runtime dependency on the
other checkout or shared abstraction was introduced. The credential itself is
intentionally shared by the maintainer. The local helpers additionally restore
absent environment variables exactly on PowerShell 7.6; the core reference was
not modified.

The audit found no non-registry resolved dependencies in the lockfile. Install
scripts are present in esbuild, @parcel/watcher and macOS-only fsevents. The
existing allowlist contains esbuild, @parcel/watcher and unrs-resolver; the
installed unrs-resolver has no install lifecycle. `install:approve:all`
approves indiscriminately and was not run. Its review belongs to a separate
coordinated installation-policy task. HDL's explicit tool downloads and 3Dmol's
pinned runtime transformation also deserve separate resource-policy review. No
installation allowlist or dependency was changed for this migration.

The current broad `example/` inclusion also ships untracked drafts, backups,
prompts and transcriptions. This is pre-existing behavior and is preserved;
review the real release candidate rather than silently pruning teaching
content.

## Validation record and remaining work

The initial audit performed registry reads and pack dry-run, without build or
registry writes. It listed 1,296 package files, 47,473,894 compressed bytes and
145,286,001 unpacked bytes. Baseline file hashes and source fingerprints were
saved locally under `.cache/npm-publishing/` for before/after comparison.

The initial local validation is recorded below as historical evidence. The
2026-12-21 alignment reuses the core's validated account/device and stored
credential. Only a real Markdown upload, its explicit human approval, and
public verification/installation of that new version remain unvalidated. The
current 0.11.0 is already public; choose an unused version deliberately. Do not
retire old credentials or declare this package's live migration complete before
those steps and the local release gate pass.

### Alignment validation on 2026-12-21

- Confirmed both checkout paths and inspected current reference code at
  `fd96f60`, `1192268` and `e06523a`; the reference checkout was not modified.
- The existing DPAPI credential authenticated as `sergiolindau` and
  successfully queried `npm stage list mathjslab-markdown --json`: zero pending
  stages. This was repeated through the adapted child-process credential
  bridge, using a diagnostic runner that executed only whoami and stage list,
  never publish.
- Public reads confirmed Markdown `latest=0.11.0`, core `latest=2.11.0` and
  core `beta=1.7.0-b1`.
- Node publishing tests passed 32/32, including session dispatch, dry-run,
  interactive/noninteractive resume, interrupted approval, repeat flags,
  already-published versions and mandatory SHA-512/SHA-1 verification.
- Windows session tests passed 13/13 with dummy tokens in temporary storage:
  DPAPI round trip, ACLs, failed/intentional replacement, process boundaries,
  corrupt storage, original-config preservation and exact absent-variable
  restoration. These tests never used the real credential or registry.
- Hashes confirmed the real `token.clixml`, `.npmrc-stage` and original
  `.npmrc` were unchanged; all monitored parent environment values, including
  original absence, were restored after the real read-only diagnostic.
- The first preservation diagnostic exposed a null-to-empty conversion in the
  PowerShell 7.6 environment-setter call. The local helper, marker restoration
  and diagnostic were corrected to explicitly remove originally absent
  variables; the repeated preservation check passed. No credential contents
  were exposed and no reference-repository fix was applied.
- No build, dependency update, version bump, source/renderer/example change,
  Git write, account/security change, token creation/replacement/revocation,
  stage upload or approval was performed during this alignment. Broader
  rendering/build tests were not repeated for these tooling-only changes.

The two initial catalogue failures remain recorded below as historical
evidence. Their current status is confirmed by the revalidation below.
`release:prepare` and standalone `release:pack` retain their full gates. No
real Markdown release artifact/receipt was created as part of this alignment.

### Example catalogue revalidation (2026-12-21)

The current working tree already contained the necessary corrections when this
investigation started. The backup chapter's relative links point to `../pt/`;
the previously split cross-references are single-line; literal label examples
in the editorial prompt are inline code; and the affected draft chapters are
formatter-stable. These changes predated this revalidation and were preserved,
including untracked backups, duplicate drafts and the existing deleted file. No
didactic text, figure, formula, fence or test assertion was edited, removed or
excluded to obtain passing results.

The two affected suites were executed before any documentation edit:

```shell
npm run test:unit -- --runTestsByPath test/markdown/ExampleCollections.spec.ts test/markdown/ExampleReferences.spec.ts
```

Both suites passed, with 26/26 tests. The reference audit covered 371 Markdown
documents and reported no issues; the existing checks also verified metadata
and references before and after repository formatting. Source fingerprints
matched the beginning of this investigation exactly.

The subsequent `npm run release:check` passed in full:

- HDL asset/source and reproducibility gates passed.
- Publishing tests: 32/32 passed.
- Lint and type checking passed.
- Unit tests: 699/699 passed, across all 46 suites.
- HDL CI helper tests: 7/7 passed.

The two historical failures no longer block the current release check. Only
this status record needed correction; the examples and existing working-tree
changes were left intact. Logs and preservation evidence are saved locally in
`.cache/example-test-fixes/`. No version change, dependency update, build,
registry upload, account operation or persistent Git operation was performed.
Version 0.11.0 remains unchanged. This passing check does not prepare or
authorize a release artifact, nor validate a new version's live npm upload and
human approval.

### Initial local implementation results (2026-12-19)

- Publishing suite: 24/24 passed with both installed CLIs, npm 12.2.0 and npm
  11.20.0, on Node 26.12.1. npm 10 was not executed. This includes a real CLI
  pack through the wrapper and a directory/tarball lifecycle dry-run against a
  loopback-only simulated registry. The simulation observed GET requests only
  and no authorization header. Reconciliation, pending approval,
  rejection/uncertain delivery, authentication failures, corruption, tags,
  identity and credential-selection guards were exercised with isolated
  fixtures. No production stage was created.
- HDL asset/source gates passed; lint and type checking passed; HDL CI helper
  tests passed 7/7.
- Existing unit suite: 697/699 passed, with two failures in 46 suites.
  `ExampleCollections.spec.ts` finds a missing link in the pre-existing
  untracked backup under `example/digital-electronics/test/`.
  `ExampleReferences.spec.ts` finds split/displaced references and unstable
  formatting in the existing Portuguese lesson and draft/test catalogue. These
  files match their pre-migration fingerprints and were not changed. The
  release gate was blocked at that checkpoint; its checks were not weakened or
  skipped. See the later catalogue revalidation for the current passing state.
- Full production build passed. Webpack emitted four warnings: ELK's
  `arguments.callee`, SAX's unresolved browser `stream`, asset size and
  entrypoint size. No dependency or renderer fix was introduced here.
- Distribution tests passed 25/25, including public exports, declarations, lazy
  chunks, real Workers, HDL integration and production rendering. The existing
  package-structure verifier passed.
- A diagnostic tarball was produced with `--ignore-scripts` under
  `.cache/npm-publishing/diagnostic/`, not registered as a validated release
  candidate. It contains 1,298 files and is 47,474,612 compressed bytes. Its
  package manifest matches the scripts at that initial checkpoint; the archive
  is historical diagnostics and must not be used for the current release.
- Tarball-content inspection found no `.npmrc`, `.env`, private-key filenames,
  npm token patterns or private-key markers. Pattern scanning is not a proof
  against every possible credential format.
- Existing source fingerprints changed only for the approved `package.json`,
  README and documentation index edits. No manifest field outside `scripts`
  changed, and no dependency, version, lockfile, example or renderer source was
  modified by this migration.

The tarball comparison preserved all teaching examples and HDL/TikZ resource
bytes. Compared with the pre-existing build, it has 29 added and 27 removed
generated chunk paths and five changed same-path files: README, package.json,
the emitted Mermaid extension, a shared browser chunk and runtime.js.
Consequently, the old distribution is not byte-identical to a clean rebuild
with the current source/toolchain. Renderer source fingerprints are unchanged;
the migration changed no build configuration or dependency. A freshly rebuilt
pre-migration baseline was not available, so full binary equivalence with that
older `dist/` is not claimed. The detailed local comparison and logs are under
`.cache/npm-publishing/` and are excluded from the package and Git.

The broader standalone browser matrix and native HDL-tool suites were not rerun
for that initial tooling change. Distribution integration tests were run; the
unit failures prevented a qualified release candidate at that checkpoint.
Installation of the diagnostic archive into isolated temporary consumers passed
public imports, declarations, optional-renderer fallbacks and three real-Worker
integration tests, including an offline recheck of that checkpoint archive.
Those runs validate the historical local archive, not a newly published
Markdown version.

The maintainer has already validated the account/passkey and shared Stage Only
setup with the core's release. Final acceptance for Markdown still needs an
unused reviewed version, passing local gates, an explicitly authorized upload,
human approval and matching public digests/tags. Old credentials and
account/package policies remain unchanged until separately authorized security
consolidation; script aliases do not revoke their authority.

## Local preparation of 0.12.0 (2026-12-21)

Status: prepared and validated locally; registry validation remains pending. No
staging upload, browser approval, Git commit/push/tag or GitHub release is
authorized by this record or was performed during preparation.

The maintainer approved version 0.12.0, the English release notes and the
changed example paths. package.json and both lockfile version fields are
0.12.0; CHANGES.md uses the preparation date 2026-12-21. No dependency range,
public entry point or consumer engine requirement was changed. Existing
teaching content, drafts, backups and deletions were preserved.

### Installed dependency correction

The first local preparation exposed a pre-existing stale node_modules tree: 81
installed package versions differed from the lockfile, including Marked,
Mermaid and Playwright. Its artifact was archived as diagnostic only, outside
the active release directory, and must not be submitted. The old installed tree
is preserved under .cache/release-0.12.0/node_modules-before-ci/ for reversal.

A credential-free npm ci --ignore-scripts --no-audit --no-fund restored the
locked installation without executing dependency scripts. npm returned zero but
omitted optional vega, vega-lite and vega-embed, so the next type check
correctly blocked preparation. An explicit no-save, scripts-disabled install of
their already locked versions (6.4.0, 6.5.0 and 7.3.0) restored that family. No
manifest/lockfile content changed during either installation. Afterwards, 742
installed package manifests matched their locked versions and all direct
runtime, optional and development dependencies were present. No security policy
or installation-script allowlist was relaxed. The exact reason for the initial
optional omission was not established; it was not treated as success.

### Fresh preparation and artifact

With the complete locked tree, release:prepare passed: HDL source and
reproducibility gates, 32 publishing tests, lint, type checking, 699 unit tests
in 46 suites, seven HDL CI checks, production build, 25 distribution tests and
package verification. Webpack retained four warnings: ELK arguments.callee,
SAX's unresolved browser stream, asset size and entrypoint size. npm also
reported existing whatwg-encoding/glob deprecations; no unreviewed dependency
update was applied to silence them.

The preserved files are:

```text
test-results/npm-release/mathjslab-markdown-0.12.0/mathjslab-markdown-0.12.0.tgz
test-results/npm-release/mathjslab-markdown-0.12.0/release.json
```

The intended tag in the receipt is latest. The archive contains 1303 files,
including 391 example/resource files, and is 47500030 compressed bytes. Its
root-level compatibility copy is byte-identical. Both digests were recomputed
from the actual archive and matched the receipt:

- SHA-512:
  `sha512-xFOw2c5TJVg2iOEo6LqF/1DfEfMX+rDScyy05out2Rl8qHktdP8n/PSw30aLJ+2ecxjDsf7L+v51+HHqMffMtg==`
- SHA-1: `bf6cfe6ae0a4d858699de407104c7e9a244a71e5`

Every archive file matched its current source/build counterpart; all example
fingerprints matched their pre-preparation values. Sensitive filename and
credential/private-key-pattern scans found no matches. Pattern scanning does
not prove the absence of every possible credential format. The submission
attempt marker is absent. The exact tarball installed into an isolated consumer
passed imports, declarations, optional-renderer fallbacks and all three
real-Worker integration tests, with install scripts disabled and offline cache
use. No consumer project was modified.

### Browser validation and publication boundary

Example references passed all 12 browser/document combinations in Chromium,
Firefox and WebKit. Structured blocks passed six contexts across those three
browsers, with and without Shadow DOM. HDL browser integration passed 72 cases
in Chrome. The initial restricted-context run passed Chromium but Firefox
crashed while opening a page, before loading a document. Firefox and WebKit
then passed unchanged assertions and security settings under the maintainer
context. Both the initial failure and successful retest logs are retained. The
tarball digest remained unchanged throughout these tests.

The broader fragment and visual baseline matrices were not rerun as part of
this targeted preparation; no renderer source was changed. The full
release:validate macro was therefore not claimed as executed.

Logs, installation comparisons, source fingerprints and artifact inspection are
under .cache/release-0.12.0/. The earlier pre-lock artifact and historical
0.11.0 diagnostic archives are not release candidates. Preserve the active
0.12.0 tarball/receipt for any separately authorized staging operation; do not
rebuild or rerun do:all to resume it. Actual npm submission, human 2FA approval
and public version/digest/tag verification remain pending and require their own
authorization. Do not revoke or replace either npm credential as part of this
local preparation.

## First authorized staging attempt (2026-12-27)

The maintainer authorized submission of the preserved 0.12.0 tarball only.
release:stage reached submission but returned FETCH_ERROR without a successful
stage response. A subsequent read-only reconciliation through release:complete
found neither the public version nor a matching pending stage. It did not
complete the release. No second upload or retry was performed.

The original tarball and receipt remain unchanged; recomputed SHA-512 and SHA-1
match both recorded digests. The submission-attempted marker is retained to
prevent an automatic duplicate upload. The secure session restored the previous
environment without changing saved credentials. No approval, npm account change
or persistent Git operation occurred.

Before retrying, inspect the npm website and diagnose upload connectivity. Only
after resolving delivery uncertainty should an explicitly authorized
release:stage -- --retry submit the same preserved artifact. Human 2FA approval
and public integrity/tag verification remain pending. Evidence is recorded in
.cache/release-0.12.0/staging-attempt.json.

## Read-only investigation of the failed submission (2026-12-27)

An independent authenticated check using the saved DPAPI credential confirmed
sergiolindau, an empty stage list for mathjslab-markdown, an E404 for public
0.12.0 and latest still at 0.11.0. These checks succeeded in about one to two
seconds each (the version lookup returned the expected E404). There is no
currently visible pending submission or public 0.12.0. This does not prove that
the failed request never reached the registry infrastructure.

The installed npm 12.2.0 source uses POST for staged publishing and embeds the
archive as base64 in its JSON request. The 47500030-byte tarball therefore
requires at least 63333376 bytes of attachment data before metadata. The helper
forces fetch-timeout=15000 for uploads as well as reads, whereas the
[official default](https://docs.npmjs.com/cli/v12/using-npm/config/#fetch-timeout)
is 300000 milliseconds. Its separate child-process timeout is 120000 ms. The
same short deadlines exist in the reference mathjslab helper; its successful
release does not establish their adequacy for this larger request.

The installed minipass-fetch uses FETCH_ERROR for request/body timeouts and
invalid JSON responses, among other failures. The release helper discarded the
original error summary/type and disabled npm logs. Therefore the historical
root cause cannot be confirmed from the retained evidence. An insufficient
15-second upload/processing deadline is the leading hypothesis; a transient
intermediary or malformed response remains possible. Current authenticated
reads show working credentials and read connectivity, but do not revalidate
stage-write permission or prove upload connectivity.

Recommended before any newly authorized retry: use the official five-minute
HTTP deadline for the upload, a slightly longer child deadline (for example six
minutes), and capture only allowlisted error categories/timings without
headers, credentials or raw response bodies. Keep read checks bounded,
automatic retries disabled and the uncertain-delivery guard intact. No release
helper code or network policy was changed during this investigation.

The tarball hashes still match the original receipt and the attempt marker
remains intact. No upload, approval, account change or persistent Git operation
was performed. Sanitized timings and findings are retained in
.cache/release-0.12.0/staging-investigation.json.

## Upload deadlines and sanitized diagnostics follow-up (2026-12-27)

With maintainer authorization, the local helper now applies a 300000 ms HTTP
deadline and a 360000 ms child-process deadline only to stage publish. Help and
read commands retain 15000 ms HTTP and 120000 ms child deadlines. No automatic
retries were enabled; fetch-retries=0, scripts-disabled execution, logs-max=0
and the uncertain-delivery guard remain unchanged. The implementation now
diverges intentionally from the reference helper's short upload deadline. This
is a transport adjustment, not confirmation of the historical root cause.

Failure messages include an allowlisted code, a fixed category, elapsed
milliseconds and the active deadlines. Categories distinguish child timeout,
HTTP timeout, invalid JSON, authentication/permission, TLS, connection, HTTP
status, output limit and unknown failures when evidence permits. Raw npm
stdout/stderr, response bodies, URLs, paths, headers and arbitrary error codes
are never included in these messages. Classification of unrecognized output
remains unknown; it is not presented as a confirmed cause. Invalid JSON from an
otherwise successful command also stops safely without echoing the payload.

Local validation passed 35 publishing tests, including deadline selection,
error categorization, adversarial secret-bearing output and the existing
duplicate-submission/recovery checks. The Windows session suite passed all 13
checks using dummy credentials, with zero registry commands or actual tokens.
Syntax, targeted formatting and whitespace checks passed. The original tarball,
receipt and submission-attempted marker are byte-identical to their pre-change
SHA-256 fingerprints. No build or pack was repeated; this change does not
replace the preserved release candidate.

No actual upload, approval or persistent Git operation occurred during this
follow-up. A real retry still requires new authorization. Local validation is
recorded in .cache/release-0.12.0/timeout-change-validation.json.

## Authorized retry with adjusted deadlines (2026-12-27)

After explicit maintainer authorization, exactly one release:stage -- --retry
was attempted against the preserved 0.12.0 archive. It failed with ECONNRESET
(category connection) after 136879 ms, with HTTP and child deadlines set to
300000 and 360000 ms respectively. Thus this attempt was interrupted before
either configured deadline; increasing the deadline alone did not resolve the
problem. The diagnostic does not identify which remote peer or intermediary
reset the connection, nor establish the exact cause of the earlier FETCH_ERROR.

A subsequent authenticated read-only reconciliation confirmed sergiolindau, an
empty staging list, public 0.12.0 returning E404 and latest still at 0.11.0.
There is no currently visible stage to approve. Read queries continue to work,
but do not demonstrate reliable delivery of the large upload. Investigating the
network path or registry-side upload handling is required before proposing
another attempt; no TLS or security policy should be weakened.

The tarball, receipt and original attempt marker still match their saved
SHA-256 fingerprints byte for byte. The secure session restored the previous
environment. No further upload, approval, release completion or persistent Git
operation was performed. Sanitized diagnostics and reconciliation are retained
in .cache/release-0.12.0/staging-retry.json. Another upload requires fresh
authorization.

## Mobile uplink investigation (2026-12-27)

The maintainer confirmed that all local Internet traffic currently traverses a
mobile-phone hotspot. This makes limited sustained upstream capacity, radio
instability, session interruption or intermediary timeouts plausible. It does
not establish a hard per-file limit in the phone or carrier network. The exact
reset origin cannot be identified from ECONNRESET or the retained timings.
[Node.js describes ECONNRESET as a connection forcibly closed by a peer](https://nodejs.org/api/errors.html#common-system-errors);
it does not identify the component responsible.

Read-only VM checks found an up virtual gigabit adapter, MTU 1500 and zero
reported packet errors/discards. These describe the VM link, not cellular
throughput or the end-to-end path MTU. HTTP_PROXY, HTTPS_PROXY and ALL_PROXY
environment variables were absent; this does not exclude system, transparent or
carrier intermediaries. No network settings were modified.

Three small unauthenticated HTTPS requests to the registry passed in 404-719
ms. The 254235-byte public package metadata response and a HEAD request for the
published 0.11.0 tarball also returned 200. Public latest remains 0.11.0 and
0.12.0 is absent. These tests transferred only small responses, no tarballs,
and provide no measurement of sustained upload capacity. No upload speed test
was performed. The latest authenticated staging reconciliation remains the
empty-list result recorded after the failed retry.

The preserved tarball is 47.5 MB; its base64 attachment alone is 63.33 MB.
Ideal transmission times, before metadata, TLS/TCP overhead, retransmissions
and server processing, are approximately:

| Sustained upload | Minimum transmission time |
| ---------------- | ------------------------- |
| 0.5 Mbps         | 16 min 53 s               |
| 1 Mbps           | 8 min 27 s                |
| 2 Mbps           | 4 min 13 s                |
| 5 Mbps           | 1 min 41 s                |
| 10 Mbps          | 51 s                      |

Thus the five-minute deadline can still be insufficient on a slow mobile
uplink. However, the observed reset after 137 seconds preceded both local
deadlines: neither slow speed alone nor the configured deadline proves its
cause. Bytes actually delivered before that reset were not measured.

The official [staging guide](https://docs.npmjs.com/staged-publishing/) and
[CLI reference](https://docs.npmjs.com/cli/v12/commands/npm-stage/) reviewed
here do not state a numeric staging upload-size cap. No authoritative current
cap was established. An
[open documentation issue reporting E413](https://github.com/npm/documentation/issues/1691)
contains user observations, not a published service guarantee. Limits cited for
GitLab, Cloudsmith or CodeArtifact must not be applied to npmjs.com. No HTTP
413 was received in our attempt; a server/intermediary size restriction is not
proved or completely excluded by the connection reset.

Preferred next comparison: keep this VM, credential configuration and exact
tarball/receipt, but use a stable fixed Internet uplink. Before any upload,
reconcile the stage list again; a retry still needs new maintainer
authorization. USB tethering could remove a Wi-Fi hop but would retain the
cellular upstream and is not evidence of solving its limits. If the same
artifact still resets on an independent stable link, collect sanitized timing
and request evidence for npm support; contacting support is a separate action.
Do not change TLS verification, authentication, package content or artifacts to
diagnose the path.

All preserved files, including the original attempt marker, still match their
SHA-256 fingerprints. No upload, approval, speed-test upload or persistent Git
operation occurred. Bounded read diagnostics are saved under
.cache/release-0.12.0/mobile-network-investigation.json.

## Second individually authorized retry on the mobile uplink

The maintainer authorized one further attempt conditional on an empty staging
list. The authenticated preflight found no staged package, public 0.12.0 was
absent and latest remained 0.11.0. Preserved-file fingerprints matched before
submission. Exactly one release:stage -- --retry was executed.

It failed with ECONNRESET (category connection) after 238690 ms, before the
300000 ms HTTP and 360000 ms child deadlines. A subsequent authenticated
reconciliation again found an empty staging list, E404 for public 0.12.0 and
latest at 0.11.0. No staged package is currently available to approve. The
reset duration differs from the previous 136879 ms attempt; the observations do
not establish a fixed elapsed-time cutoff or an exact reset origin.

The tarball, receipt and original attempt marker remain byte-identical to their
saved fingerprints. No second upload in this turn, approval, completion or
persistent Git operation occurred. Evidence, timestamps and reconciliation are
preserved in .cache/release-0.12.0/second-staging-retry.json. Further upload
attempts require new authorization.

## Third individually authorized retry on the mobile uplink

The authenticated preflight confirmed an empty staging list, no public 0.12.0
and latest at 0.11.0. After verifying the preserved files, exactly one further
release:stage -- --retry was executed under the maintainer's conditional
authorization. It failed with ECONNRESET (category connection) after 148573 ms,
before the 300000 ms HTTP and 360000 ms child deadlines.

Authenticated reconciliation again found no pending stage, E404 for public
0.12.0 and latest still at 0.11.0. There is no stage available for approval.
The original tarball, receipt and attempt marker remain byte-identical to their
saved fingerprints. The previous session environment was restored. No further
upload, approval, release completion or persistent Git operation was performed.
Evidence and timestamps are retained in
.cache/release-0.12.0/third-staging-retry.json. Further uploads require new
authorization.

## Successful individually authorized submission

Following a new authenticated empty-stage preflight and preserved-file
verification, exactly one further release:stage -- --retry succeeded. npm
returned stage ID 066d68db-9568-4460-a3b5-f91817146e1f for
mathjslab-markdown@0.12.0, intended tag latest. The release helper confirmed
the staging response integrity matched the preserved receipt. A subsequent
read-only stage list independently matched version, tag and SHA-1
bf6cfe6ae0a4d858699de407104c7e9a244a71e5; its initial status was validating.
This is npm-side validation, not human approval or effective publication.

Public 0.12.0 was still absent (E404) and latest remained 0.11.0 at the check.
The tarball, original receipt and attempt marker remain byte-identical to their
saved fingerprints. No further submission, human approval, release completion
or persistent Git operation was performed. The secure session restored the
previous environment. Evidence and timestamps are saved in
.cache/release-0.12.0/fourth-staging-retry.json.

The maintainer must review this stage in the npm website's Staged Packages tab
on the physical device with the functional passkey, wait for npm's validation
if necessary, and approve using 2FA. No rebuild or upload is needed. After
approval is reported, perform read-only public version, both digests and
intended-tag verification before declaring the release complete. The successful
mobile-link attempt does not identify the cause of the previous connection
resets.

## Official references reviewed on 2026-12-19

- [Updated target: February 28, 2027](https://blog.github.com/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/).
- [Initial npm 12 security announcement](https://blog.github.com/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/).
- [Account-management token restrictions](https://blog.github.com/changelog/2026-07-31-restricting-npm-bypass-2fa-granular-access-tokens/).
- [Stage-only tokens](https://blog.github.com/changelog/2026-09-18-stage-only-npm-tokens-for-safer-automation/).
- [Staged publishing and website approval](https://docs.npmjs.com/staged-publishing/).
- [Stage command, tags and package policy](https://docs.npmjs.com/cli/v12/commands/npm-stage/).
- [Token permissions](https://docs.npmjs.com/about-access-tokens/).
- [Creating tokens](https://docs.npmjs.com/creating-and-viewing-access-tokens/).
- [2FA setup](https://docs.npmjs.com/configuring-two-factor-authentication/).
- [Accessing npm with 2FA](https://docs.npmjs.com/accessing-npm-using-2fa/).
- [Recovery and 72-hour security hold](https://docs.npmjs.com/recovering-your-2fa-enabled-account/).
- [Package publishing policy](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification/).
- [npmrc and variable interpolation](https://docs.npmjs.com/cli/v12/configuring-npm/npmrc/).

The stage-specific documentation recommends disallowing token direct
publication; the generic package-policy page describes token restrictions more
broadly. Confirm compatibility on this package before any authorized policy
change. Older token documentation still mentions January 2027; the December
announcement supersedes that target and says bypass-2FA direct-publish tokens
will expire.
