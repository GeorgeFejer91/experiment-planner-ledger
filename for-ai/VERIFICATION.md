# Verification

## Two-runner gate

Always apply this gate to changes in authored settings, defaults, export,
asset binding, interpretation or execution. Ledger owns authoring. Experiment
Runner and VLC+ must consume the same unchanged master JSON and assets.
No target-specific export, second preset or re-entry of settings is allowed.

1. Trace each affected field from Ledger through **both** runners. Update the
   writer, readers, runtime consumers and regression tests wherever needed.
   Preserve prior generations and their original meanings.
2. Save and reopen a non-default synthetic study in Ledger. Use identical bytes,
   verified assets, participant, language and variant in both runners. Compare
   resolved steps and observe the affected playback, layout, feedback, input,
   timing and recorded outputs. Check that local preferences cannot override
   the authored settings.
3. Reject unknown or unsupported requirements and missing or altered assets
   with a clear reason before playback or acquisition. Never silently skip,
   substitute or reinterpret a setting.
4. Record the fixture digest, source revisions and separate evidence for
   Experiment Runner and VLC+. Parsing alone or one passing runner cannot
   establish compatibility. If either runner lacks a consumer or verification,
   keep the change open and name the gap. A safe refusal is still a gap.

## Extraction gates

Run `pnpm install --frozen-lockfile`, `pnpm surveyjs:check`, `pnpm test`,
`pnpm desktop:build` and `pnpm build:pages`. Browser output must contain the
selected Planner and companion views, no Runner app, and a closed module graph.
Compare all shared authoring/recipe modules with the sibling's source: UI
differences must not change normalized settings, schema dispatch or recipe bytes.

Run `powershell -NoProfile -ExecutionPolicy Bypass -File for-ai/scripts/check-context.ps1 -ProjectRoot . -RequireRemote`
after publication. Confirm public visibility, main default, clean Git status
and local HEAD equal to the GitHub main ref. Local generated evidence belongs
in ignored `.for-ai-local/`, not in research data or durable policy.

## Native and release gates

```powershell
pnpm planner:cli:build
cargo fmt --manifest-path native/Cargo.toml --all -- --check
cargo check --locked --manifest-path native/Cargo.toml --all-features
cargo check --locked --manifest-path native/Cargo.toml --no-default-features
```

Run Cargo serially. Native executable, hidden CLI, installed media save/reopen,
visual geometry, accessibility, error recovery and installer checks require
their own evidence. The standing visual verification and laptop installation
instructions below authorize their required desktop checks. Other desktop
actions need matching authorization.
Headless checks may inspect generated UI; they do not qualify an installed app.

The extracted Node suite covers Planner and shared contract modules. Monorepo
Runner execution, suite installer/deployment and bundled-media-corpus tests are
outside this repository. Their exclusion does not establish a pass.

Use VERIFIED, PARTIAL, BLOCKED or NOT RUN for the named scope. Builds and unit
tests never prove participant playback, physical timing, recording or release
readiness. Historical source receipts are not fresh extraction results.

## Visual verification after UI edits

UI edits require fresh visual verification before completion unless they qualify
for the minor-edit skip below. Use `uncodixfy-pretext` for HTML and WebView layout
and follow the [UI layout verification contract](../docs/ui-layout.md#verification-on-every-affected-ui-path).
Inspect the rendered result and measure the affected geometry in the browser or
Tauri WebView for each affected target. For major desktop UI edits, include the
edited flow in the installed laptop app after the update below.

Fix any clipping, unintended overflow, overlap, or loss of readable text or
controls, then repeat the affected checks. Record the surfaces, window sizes,
states and results in `PROJECT.md`. Keep inspected screenshots and measurement
receipts under `.for-ai-local/`. If a required target or visual check is
unavailable, record the exact blocker and leave that check incomplete. Builds,
unit tests, accessibility trees and Pretext predictions cannot establish visual fit.

The local pre-commit hook checks staged Planner frontend and desktop window
files. Enable it once in a checkout with `git config --local core.hooksPath for-ai/hooks`.
Stage the changed UI, run `node for-ai/scripts/check-ui-evidence.mjs start` with
all affected targets (`browser`, `webview`, or `installed-laptop`), then run the
visual checks. Use `installed-laptop` for major desktop UI edits. Record the
inspected screenshots and measurements with
`node for-ai/scripts/check-ui-evidence.mjs record .for-ai-local/<task>/review.json`.
The manifest has a `checks` array. Use this shape for each checked state:

```json
{
  "checks": [{
    "target": "webview", "surface": "Flubber settings", "state": "Compact response settings",
    "width": 540, "height": 520, "inspected": true,
    "pretext": "pass", "accordion": "pass", "overflow": "pass",
    "screenshot": "compact.png", "measurements": "geometry.json"
  }]
}
```

Artifact paths are relative to the manifest. Use `not-applicable` for Pretext or
accordion only when the check has no such surface. Generate the PNG and JSON
after starting the run. The hook rejects changed UI or evidence after recording.
It checks the receipts. Visual inspection and target selection remain the
reviewer's responsibility.

For a fast, minor UI edit whose impact is cosmetic, run
`node for-ai/scripts/check-ui-evidence.mjs skip "<specific reason>"` after staging.
Record the reason in `PROJECT.md`. The skip is tied to that staged UI and does
not apply to edits that affect text fit, layout, responsive behavior, accordions,
or overflow. Major edits still require the laptop installation below.

## Windows installer dependencies

Build the installer with `pnpm desktop:installer`. Verify FFmpeg and ffprobe
from the installed Ledger with a clean PATH and no tool overrides. Test both
probing a compatible MP4 and converting an input that requires it.

## Laptop installation after major edits

The user has given standing authorization to build, install, launch, and verify
Ledger on their Windows laptop after every major product edit. The agent making
the change runs this gate automatically as part of the same task.

Major edits include meaningful changes to UI, behavior, native or domain logic,
dependencies, or packaging. Apply the gate to each completed substantial change.
Documentation-only and trivial text changes need installation when the user
requests it.

1. Run the relevant checks and package a fresh Windows installer from the
   verified source using locked dependencies and the existing local setup.
2. Update the existing Ledger installation in place. Preserve researcher files,
   settings, and unsaved work. If the running app needs the user's attention to
   save and close a draft, ask for that step and continue the update once cleared.
3. Check the installed executable against the build, allowing Tauri's bundle
   marker. Launch the installed executable and confirm that the Planner window
   loads and responds. Exercise the edited flow where applicable and leave the
   app running.
4. Record the source commit, installer result, installed artifact, and launch
   evidence in `PROJECT.md`. Store detailed receipts in ignored `.for-ai-local/`.

The task is complete only when this gate passes. If a failure is recoverable,
resolve it and retry. If installation, launch, or laptop access remains blocked,
record the exact blocker and the pending check in `PROJECT.md` and report both.

## Current evidence — 2026-11-04

VERIFIED for repository extraction: 1132 Node tests passed, zero failures and
zero skipped. Frozen dependency install, full SurveyJS vendor/fixture checks,
desktop frontend build and static browser build passed. Rust formatting and
`cargo check --locked` with `--all-features` and `--no-default-features` passed
for the Planner library and binary targets. Both source snapshots retain the
same 66 checked shared authoring modules; no schema or setting default was changed.

Headless Chrome loaded the built browser artifact at 1280x860: selected
`ledger` interface, seven planning sections, zero bootstrap/errors and no
participant execution panel. The initial screenshot was inspected. This is a
startup/entrypoint check, not the full responsive/accessibility matrix or a native
WebView check. Local logs, screenshot and receipt stay under `.for-ai-local/`.

Preserved publisher originals and source snapshots retain their existing
whitespace. The source-preservation attributes keep original questionnaire TSV
columns and OpenLAV source bytes intact. Modified control-plane/build files pass
the whitespace check; scientific source material is not reformatted for a lint.

PARTIAL overall product readiness: native executable/CLI runtime, real-media
save/reopen, installers and full accessibility/geometry qualification are NOT RUN.
No signing, installer publication, website deployment or participant run occurred.
For-AI structure/safety check passed with `-RequireRemote`. Initial private visibility,
main default, clean Git and actual remote SHA equality were verified for product
commit `f55b65b6b2a3db698532da06000205910e0d75ee`. [GitHub CI](https://github.com/GeorgeFejer91/experiment-planner-ledger/actions/runs/41825253926) passed for that exact source;
this handoff changes documentation only. PROJECT.md owns the next product gate.

The subsequent access change was verified through GitHub: PUBLIC visibility and
a pending collaborator invitation for `afourcade` with write permission. All
local commits were checked for high-confidence secret patterns before exposure;
none matched. This bounded check is not a complete security audit. Product
code and its existing test evidence are unchanged.
