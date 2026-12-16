# Project contract

## Purpose and product boundary

Experiment Planner Ledger helps researchers author local video-affect studies. Its sibling is
[experiment-planner-classic](https://github.com/GeorgeFejer91/experiment-planner-classic). Both target the same authoring capabilities and
versioned recipe semantics; their default interfaces differ.

The Planner owns workspaces/media catalogues, questionnaires/languages,
variants and named intervals, screen layout, feedback/input configuration,
validation, save and editable reopen. Preview is an authoring simulation.
Participant allocation, execution, sampling, actual timestamps, LSL/XDF and
recording belong to the separate [Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner).
This repository ships no Runner app. Shared recipe changes must be checked
against that independently versioned consumer as well as the sibling Planner.

## Architecture

- `experiment-planner/web/`: browser UI and shared pure authoring modules.
- `experiment-planner/desktop/`: Tauri WebView frontend and Vite configuration.
- `native/`: existing Rust crate, Planner executable and hidden authoring CLI.
- `docs/`: versioned contracts, research provenance and dependency licences.
- `test/`: synthetic authoring/contract fixtures and Node regression tests.
- `scripts/`: Planner build and verification tools.

The inherited native library still contains coupled Runner/session modules.
They are implementation dependencies, not a delivered participant application
or permission to add recording features. Prune only with contract/build evidence.

## Scope and invariants

Preserve historical recipe generations and questionnaire wording, codes,
citations and licences. Never silently replace a researcher's setting or
upgrade an opened recipe. Browser authoring has no native filesystem grants,
global input, LSL/XDF or timing authority. Use HTML video; no retired native
player stack. Optional spatial recipe fields do not establish XR device support.
Private instrument installs and participant data remain researcher-local.

## Extraction task and acceptance

Source: [Affect Research](https://github.com/GeorgeFejer91/affect-tracker-research/tree/25a429024ace0074119c2a44fb4e661670f0e84d).
Interface: **ledger**. A source snapshot is preserved without copying the
monorepo's Git history, participant results, bundled videos or Runner frontend.
Related contracts remain available for compatibility, not additional app scope.

- [x] Bootstrap a separate repository using the installed For-AI scaffold.
- [x] Extract the actual ledger interface and matching authoring source.
- [x] Verify shared domain parity with the sibling, tests and both frontend builds.
- [x] Publish privately with reciprocal documentation links and verify remote HEAD.

## Windows desktop install — 2026-11-11

- [x] Built an unsigned Windows x64 NSIS installer for `0.4.0-alpha.1` from
  `main` at `0054b07` using the frozen pnpm and locked Cargo dependencies.
  The local build enabled NSIS through a Tauri config overlay and disabled LTO.
- [x] Installed for the current Windows user and launched the installed binary.
  Setup exited with code 0. Verified the Installed Apps entry, the Start menu
  shortcut target, and the visible, responsive Planner window with all seven
  Ledger sections through Windows UI Automation.
- [x] Configured the current Windows user's global `Alt+S` region capture in
  ShareX Portable 22.4. Verified silent launch from the Windows Startup
  shortcut and a local 193×113 PNG retaining the original frame after the
  synthetic test window changed. Screenshots save in Pictures/Screenshots
  with uploads disabled. Startup was verified within the current session.
- [ ] Create and reopen the same real-media recipe in both installed Planner
  interfaces. Compare settings, recipe version, and media references.
  On 2026-12-08, the Planner parser accepted a real-media version 6 export, and
  the scheduled MP4 matched its saved SHA-256 and length. An indented reading
  copy round-tripped to the exact original bytes. The parser requires the
  original canonical bytes for Open. The installed-app comparison is pending.
  All six packaged video paths matched their recorded SHA-256 values. Three
  identical-content pairs occupied the library root and its videos subfolder.
  The variant referenced only the root copy of its scheduled clip.

Build logs and install and launch receipts are under `.for-ai-local/windows-install/`.
Overall research-release qualification remains open. Task state and evidence belong here.

## Session observation — 2026-11-04

Extraction task complete. This repository is public at [experiment-planner-ledger](https://github.com/GeorgeFejer91/experiment-planner-ledger),
default branch `main`, under the canonical `Documents/GitHub/experiment-planner-ledger` folder.
The last verified product commit is `f55b65b6b2a3db698532da06000205910e0d75ee`; local HEAD and the actual remote
main ref matched, with a clean tree before this documentation-only handoff.
[GitHub CI](https://github.com/GeorgeFejer91/experiment-planner-ledger/actions/runs/41825253926) passed frozen install, SurveyJS checks,
the full extracted Node suite and both frontend builds. The remote-required
For-AI context/safety check passed. Final handoff documentation is the subsequent
checkpoint; inspect fresh Git state rather than assuming this observation persists.

Local native checks passed with all features and no default features, and Rust
formatting passed. Headless Chrome at 1280x860 loaded the selected interface with
seven sections, no startup errors and no participant Run panel. All 66 checked
shared authoring modules match the sibling. Five OpenLAV publisher-original
files retain exact source Git bytes. No video bytes, participant results or
Runner application are tracked. The source monorepo remains clean and unchanged.

No extraction blocker remains. Overall product/research-release readiness stays
open. Next acceptance check: create and reopen the same real-media recipe in both
installed interfaces without setting loss, silent version changes or hidden
ambient dependencies. Native executable/CLI runtime, real-media save/reopen,
installer, full accessibility/geometry and Runner session qualification are NOT RUN.
The initial creation was private. The user's 2026-11-04 follow-up explicitly
authorized public visibility and collaborator access for Antonin Fourcade.
GitHub verified PUBLIC visibility and a pending write invitation for
[`afourcade`](https://github.com/afourcade). He must accept the invitation;
pending status is not active write access. No product code changed.
Future product changes and publication follow matching session authorization.

## Flubber settings layout — 2026-11-11

- [x] Fit the settings companion with Pretext and the stretch accordion layout.
  Headless Chrome passed 196 layout cases from 320×480 portrait and 568×360
  landscape through 800×780, including the native 540×520 frame and long
  color labels. Checked the header and footer anchors, spacing, and tab focus.
- [x] Verified 28 cases connected to the live browser Planner, including square,
  custom-grid, and continuous response modes. Text-spacing overrides passed 42
  cases at 540×520, 320×660, and 800×780. At 320×520, the densest sections still
  need more height with all spacing overrides applied.
- [ ] Verify the updated companion in the installed Windows WebView.

All 1,132 Node tests and both frontend builds passed. Local browser evidence is
in `.for-ai-local/flubber-layout/`.
The local branch `codex/flubber-settings-layout` is based on `0054b07`.

## 2D Grid zero axes — 2026-12-01

- [x] Emphasize both zero axes with a white cross and dark border in the
  shared feedback surface, retaining the cross in continuous and stepwise modes.
- [x] VERIFIED: 30 focused preview tests, `pnpm desktop:build`, and
  `pnpm build:pages` passed. Headless Chrome passed 108 combinations of three
  display sizes, square/rectangular grids, both response modes, and colored or
  transparent feedback on light, dark and grey backgrounds. Evidence:
  `.for-ai-local/grid-zero-axes/`.

- [x] Built and installed the updated unsigned Windows x64 NSIS package from
  `a1cd114`; installer exited 0. Installed executable matches the release build
  apart from Tauri's expected NSIS bundle marker. Launched without a console;
  process is responsive and Windows UI Automation confirms the loaded Planner
  and seven-layer navigation. Receipts are in the same local evidence directory.

Native screenshot verification: BLOCKED by window-capture timeouts; the browser
visual checks above passed. Packaging succeeded under PowerShell 7 after Windows
PowerShell treated the unsigned-build warning as an error. Local branch
`codex/grid-zero-axes` is based on `33a3c3a`; no push or merge requested.

## Visual feedback choices — 2026-12-01

- [x] Offer only Flubber and Affect Grid in the feedback selector, with two
  equal-width buttons. Rename grid status and accessible preview descriptions.
  Preserve the saved `grid` token and existing `procedural-face` recipe support.
- [x] VERIFIED: all 1,132 Node tests passed; both frontend builds passed.
  Headless Chrome checked both labels with the existing Pretext fitter at
  320×480, 568×360, 540×520 and 800×780, plus keyboard/pointer selection and
  the Affect Grid preview description. The screenshot was visually inspected.
  Evidence: `.for-ai-local/feedback-options/` and the adjacent build/test logs.
- [x] Built and installed the updated unsigned Windows x64 NSIS package from
  `3872f37`; installer exited 0. Installed bytes match the release executable
  apart from Tauri's expected NSIS marker. Launched the installed app without
  a console and verified its responsive process and Windows WebView controls:
  Flubber and Affect Grid are present, with no Face button. Native receipts and
  accessibility evidence are in `.for-ai-local/feedback-options/`. Native visual
  geometry was not requalified.

Local changes started from `7351ff6` on `codex/grid-zero-axes`; no push or merge
requested. Pre-existing skill edits and Windows-install notes remain untouched.

## Video playback source check — 2026-12-01

- [x] Planner `c650ac8` selects `unqualifiedWebview` in `ui-view.js`. Runner
  `b31cf27` plays scoped `research-media` URLs through `HTMLVideoElement`, with
  observed `playing` and `ended` events. Verified by source inspection.

## Standing laptop verification instruction — 2026-12-03

- [x] Made Windows installation and launch an automatic completion gate for
  every major Ledger product edit. `AGENTS.md`, the For-AI router, and the
  working loop all point to the canonical rule in `VERIFICATION.md`.
- [x] Rechecked the running installation from `75ffef7`. The binary matched
  the installation receipt, the Planner responded, and Windows reported both
  Visual Feedback window titles. Evidence: `.for-ai-local/feedback-window-install/rechecked.json`.

## Standing visual verification instruction — 2026-12-01

- [x] Required rendered inspection and measurement after every UI edit for
  Pretext fitting, stretch accordions where used, and overflow prevention.
  Major desktop UI edits include the changed flow in the installed laptop app.
  Verified the instruction links and passed For-AI context and whitespace checks.

Instruction-only change on `codex/grid-zero-axes`, starting from `88768e2`.

## UI verification enforcement — 2026-12-02

- [x] Enabled the local Git pre-commit hook in the laptop checkout. It requires
  fresh screenshots and geometry for staged UI changes, or a staged-change
  skip with a specific reason for a minor UI edit. The repository workflow
  still requires installed laptop verification for major desktop UI edits.
- [x] VERIFIED: all 1,133 Node tests and the For-AI context and whitespace
  checks passed. The hook test exercised real commits with missing, stale,
  altered and valid evidence, plus accepted and stale skips.

Workflow-only change on `codex/grid-zero-axes`, starting from `7d2e4bb`.

## Workspace & Libraries video imports — 2026-12-02

- [x] Reproduced the empty list on the previous Windows build after the picker
  copied and verified a synthetic MP4. Ledger now refreshes the library even
  when the legacy condition-pools panel is absent.
- [x] All 1,133 Node tests, the 129-check Planner browser qualification with the
  catalogue regression, and both frontend builds passed. Inspected populated
  library screenshots and verified Pretext heading fit, pagination and overflow
  at 900×640, 1280×860 and 1480×960 in Chrome and the installed Windows WebView.
- [x] Built and installed the unsigned x64 NSIS update for the source in
  `6ef6416`. Setup exited 0 and the installed executable matched the release
  build apart from the NSIS marker. Imported one MP4 and a nested MP4 via the
  two Windows pickers in an isolated workspace. Both appeared in the library
  and matched the original bytes. A normal launch remained open and responsive
  with all seven Ledger sections.

Evidence: `.for-ai-local/video-import/`. The fix is local on
`codex/grid-zero-axes`; the real-media recipe comparison between both Planners
remains open.

## Workspace & Libraries confirmation — 2026-12-02

- [x] Reproduced the P1 error on the previous Windows build with a verified
  3041.667 ms MP4. Normalize WebView durations to the recipe's existing
  whole-millisecond representation after validating the decoded positions.
- [x] All 30 Rust workspace tests, all 1,133 Node tests, Rust formatting and
  both frontend builds passed. The new Windows build imported both test
  videos, opened Languages & Study Assets after confirmation, and also
  confirmed the same existing workspace that the previous build rejected.
  The original video bytes matched. Inspected WebView rendering and measured
  heading fit and page bounds for Workspace & Libraries and the next layer.
- [x] After the user closed Ledger, installed the update (NSIS exit 0) and
  matched the installed executable to the build apart from its NSIS marker.
  The installed app reopened the same test workspace and confirmed P1,
  opening Languages & Study Assets. A normal launch remained open and
  responsive with all seven Ledger sections.

The local source fix is `2ffc07f` on `codex/grid-zero-axes`. The built installer,
screenshots and test receipts are under the build target and
`.for-ai-local/video-confirmation/`. No push or merge requested.

## Screen & Layout confirmation follow-up — 2026-12-02

- [x] Verified the open installed Ledger reported Screen & Layout confirmed
  and six of six confirmations, with Review & Export open. Default layout
  confirmation also passed in the browser with synthetic catalogue geometry.
  The earlier failure message was unavailable and the source was unchanged.

## Review & Export media preparation — 2026-12-02

- [x] Observed the installed Ledger stop before the save dialog because
  `ffprobe` was missing. Added the existing local FFmpeg and ffprobe binaries
  and their licence to the Ledger installation directory with the user's
  session still open. Verified the installed app found them there without PATH
  configuration and prepared two synthetic MP4s without converting either.
  Evidence: `.for-ai-local/review-export/`.

## Visual Feedback window titles — 2026-12-03

- [x] Rename the two companion windows and their Ledger controls to Visual
  Feedback Settings and Visual Feedback Preview. All 1,133 Node tests, both
  frontend builds, Rust formatting and the locked Windows build passed.
- [x] Inspected and measured 12 browser and four Windows WebView states. The
  Settings title passed Pretext and fit alongside the header actions at
  320×480, 568×360, 540×520 and 800×780. The settings panel retained its anchors
  and fit without overflow in the tested Look and Response tabs. The Ledger
  buttons fit at 320×660, 900×640 and 1280×860. Windows UI Automation reported
  both new window titles. Evidence: `.for-ai-local/feedback-window-titles/`.

- [x] Installed the Windows NSIS package from `75ffef7` on
  `codex/grid-zero-axes`. Setup exited 0, and the installed executable
  matches the build apart from Tauri's NSIS marker. The installed app
  launched with all seven Ledger sections and both renamed companion
  windows. FFmpeg and ffprobe retained their existing hashes.
  Evidence: `.for-ai-local/feedback-window-install/`.

## Windows runtime packaging and final JSON save — 2026-12-03

- [x] Package FFmpeg and ffprobe 9.1 with the Windows x64 NSIS installer and
  resolve them beside the installed Ledger executable. Verified the pinned
  archive and all four tool and notice hashes. The generated NSIS script
  includes the offline WebView2 runtime installer.
- [x] Preserve confirmations when media references stay the same. Capture the
  current acquisition policy in recipe v6 with or without questionnaires.
  The 1,135 Node tests, Rust formatting, locked release build and static browser
  build passed. The browser test saved and read back a Desktop screen recipe
  with two synthetic videos and no questionnaires.
- [x] In the Windows build, switching the variant to the converted video and
  reconfirming the affected layers allowed Save to write the converted asset
  reference. Converting a source changes the catalogue identity.
- [x] Added the native dependency requirement to the shared For AI skill,
  AffectTracker verification, and Ledger installer verification instructions.
- [x] Installed the locked Windows build from `87381a4` plus the changes in
  this entry. Setup exited 0. Its SHA-256 begins `47DC4D12BB28C0FC`, and the
  installed executable matches the build apart from the Tauri NSIS marker.
  Setup restored both tools to the app directory. Without either tool on PATH
  or an override, the installed app probed MP4 and converted a synthetic WebM.
- [x] From the installed app, saved and read back a Desktop screen recipe with
  two synthetic MP4s and no questionnaires. All six confirmations remained
  current. Inspected Review & Export at 900×640, 1280×860 and 1480×960 in the
  installed WebView and Chrome. Pretext and overflow checks passed. Relaunched
  the installed app with all seven Ledger sections visible and responsive.

Local test receipts and screenshots are under `.for-ai-local/bundled-video-tools/`.
This laptop already had WebView2. Installation of that offline payload on a
fresh Windows system remains untested. The changes are local.

## Replace an existing final JSON — 2026-12-12

- [x] A Windows Save dialog selection can replace a regular recipe JSON after
  confirmation. The native writer validates and stages the recipe and its
  questionnaire references before replacement, then verifies the saved bytes
  and hash. Browser exports that use a file picker can also replace the chosen
  file. Classic `b1e09d6` was checked for the same rejection. Recipe formats are
  shared and the fix is local to Ledger.
- [x] All 1,136 Node tests, 17 native recipe-file tests, SurveyJS checks, Rust
  formatting, and both frontend builds passed. The native Windows harness used
  a copy with the Common Controls activation manifest. In Chrome, a real file
  handle accepted the exact shorter replacement. Inspected Review & Export in
  Chrome and installed WebView at 900 × 640, 1280 × 860, and 1480 × 960.
  The heading and Save button fit and the affected panels had no overflow.
- [x] Installed the locked Windows x64 NSIS build from `6668136` with the native
  writer blob `ce0ea95` and browser writer blob `9737db9`. Setup exited 0, the
  installer SHA-256 begins `35A75EEFBEAE30A3`, and installed `0.4.0-alpha.1`
  matched the build byte for byte. In the installed app, choosing No preserved
  a disposable existing file byte for byte. Choosing Yes replaced it with a
  version 6 recipe and the app acknowledged the exact bytes and hash. The
  bundled media tools passed the clean-PATH probe and conversion checks. The
  normal launch responded with all six ledgers and was left running.

Evidence is under `.for-ai-local/recipe-overwrite/`. The change is local on
`codex/grid-zero-axes`.

## Ledger navigation and WebXR layout — 2026-12-07

- [x] Removed the standalone VR screen layout layer. Flubber & Controls opens
  Review & Export directly. Desktop Save records an excluded WebXR layout when
  disabled. Review retains editable WebXR layouts and explicit confirmation
  for WebXR recipes.
- [x] Passed all 1,135 Node tests, the SurveyJS checks and both frontend builds.
  The browser confirmation cycle passed 45 checks. The historical WebXR recipe
  and profile round-trip passed 60 checks. The browser Desktop recipe cycle
  passed 66 checks, including an unchanged copy and a save after exact media
  rebinding. Saved and read back a Desktop recipe with two synthetic MP4s in
  Chrome and the installed Windows app.
- [x] Inspected and measured nine Chrome states and six installed WebView
  states. The smallest browser windows were 320×480 and 568×360. Desktop
  checks covered 900×640, 1280×860 and 1480×960. Pretext headings, panel and
  pagination bounds, and the six-layer rail passed. Chrome keyboard navigation
  passed Arrow Up, Arrow Down, Home and End.
- [x] Built the locked Windows x64 NSIS update from `864c0a1` with this change
  using a local zlib installer overlay. Setup exited 0 and the installer SHA-256
  begins `50A01369611C816A`. The installed executable matched the release build
  apart from the Tauri NSIS marker. Bundled tools matched their staged hashes.
  The app probed MP4 and converted a synthetic WebM without tools on PATH or
  overrides. After a normal launch, Windows UI Automation reported the visible
  responsive Planner with all six Ledger layers.

Evidence is under `.for-ai-local/remove-vr-layer/`. The changes are local on
`codex/grid-zero-axes`. Real-media comparison against Classic remains open.

## Study languages and questionnaires — 2026-12-07

- [x] Removed the standalone Languages & Study Assets tab. Workspace confirmation
  opens Stimulus Presentation Order. Review & Export opens the existing editor,
  and its confirmation still applies before saving a new recipe.
- [x] Passed all 1,135 Node tests, the SurveyJS checks and both frontend builds.
  Chrome passed 69 live authoring checks and 79 historical codec assertions.
  Saved and read back version 6 recipes with two synthetic MP4s in Chrome and
  the installed app. A separate legacy questionnaire browser fixture failed
  its presentation undo assertion on both the baseline and this change.
- [x] Inspected and measured the five-layer navigation, pagination, and
  questionnaire dialog in Chrome from 320×480 and 568×360 through 1480×960,
  and in the installed WebView at 900×640, 1280×860 and 1480×960. Pretext and
  overflow checks passed. Verified the Review issue link, Escape and focus
  return, and the nested prebuilt questionnaire dialog.
- [x] Built the locked Windows x64 NSIS update from `2e41fc8` with this change.
  Setup exited 0 and the installer SHA-256 begins `AB1E0D96ADBB9A06`. The
  installed binary matched the build apart from the Tauri NSIS marker. Bundled
  media tools matched their staged hashes and converted a synthetic WebM without
  PATH entries or overrides. Windows UI Automation confirmed five sections and
  a responsive Planner after normal launch. The app remains open.

Evidence is under `.for-ai-local/remove-questionnaire-layer/`. The changes are
local on `codex/grid-zero-axes`. Real-media comparison against Classic remains open.


## Visual Feedback Settings in Flubber & Controls — 2026-12-07

- [x] Moved the five settings tabs into the Ledger sheet and removed its
  standalone Settings window. The separate Visual Feedback Preview, trial layout,
  color editor, input capture, and explicit P5 confirmation remain available.
- [x] Passed all 1,129 Node tests at bounded concurrency, the SurveyJS checks,
  both frontend builds, Rust formatting, and the For-AI context check. Two
  CLI-driver deadline failures during the concurrent installer build passed on
  the bounded rerun. Checked the Classic sibling's shared rendering defaults.
- [x] Measured 53 Chrome and 25 installed WebView states and inspected 48
  screenshots. Browser coverage included 320×480 and 568×360, and Windows
  coverage ranged from 900×640 to 1480×960. Pretext, pagination, keyboard tabs,
  dialog focus, and overflow checks passed. Verified that confirming feedback
  advances to Review & Export.
- [x] Authored and reopened a version 6 browser recipe with two synthetic videos.
  The installed app saved the same edited grid mode, color, and response duration,
  which matched in the saved JSON. The unattended native reopen retry stopped
  at the Workspace picker.
- [x] Built the locked unsigned Windows x64 NSIS update from the changes based
  on `ff1bb5a`. Setup exited 0, the installer SHA-256 begins `9811B9493C5D8B8B`,
  and the installed binary matched the build apart from the Tauri NSIS marker.
  Windows UI Automation confirmed the responsive Planner, all five settings
  tabs inline, and the separate Preview window. Ledger remains open on
  Flubber & Controls.

Evidence is under `.for-ai-local/feedback-inline/`. The changes are local on
`codex/grid-zero-axes`. Real-media comparison against Classic remains open.

## Windows default video library — 2026-12-08

- [x] Windows setup creates the default workspace video library at
  `Downloads\Affect Research\Experiment Planner\workspace\assets\stimuli`.
  The NSIS hook test verified fresh creation, repeat setup, and safe failure
  when an existing file occupies the folder path.
- [x] Passed all 1,129 Node tests, SurveyJS checks, Rust formatting, the
  desktop build, and the For-AI context check.
- [x] Built and installed the locked, unsigned x64 NSIS update based on
  `dbc4ee9`. Setup exited 0 and its SHA-256 begins `8CEFFA0BE7354E0B`.
  The installed binary matched the build apart from the Tauri NSIS marker.
  All three existing library files matched their pre-install hashes. The
  installed Ledger opened and displayed all five sections and all three
  videos in the default workspace. Bundled tools probed an MP4 and converted
  synthetic WebM to H.264 with a clean PATH. Ledger remains open.

Evidence is under `.for-ai-local/central-video-library/`. The change is local
on `codex/grid-zero-axes`. The real-media comparison against Classic remains open.

## Visual Feedback Preview resizing — 2026-12-09

- [x] Enabled native edge and corner resizing on Windows. The preview keeps
  its 1:1 client area during drags and opens at 260×260 logical pixels.
- [x] The previous installation failed the resizable-window check. On the
  updated installation, corner, horizontal edge and vertical edge drags
  kept both dimensions equal at every sampled point. Center drag moved the
  window without resizing it.
- [x] Inspected Flubber and Affect Grid in the installed WebView at 134×134,
  260×260 and 332×332 CSS pixels. All six rendered checks passed containment
  and overflow. The preview has no visible text or accordion controls.
- [x] All 1,129 Node tests, Rust formatting and the locked Windows release
  build passed. The unsigned x64 NSIS installer built from `29d3bdc` plus
  this change exited 0. Installed executable bytes match the build apart
  from the NSIS marker. A normal launch showed the preview and all five
  Ledger sections, and Ledger was left running.

Local evidence is under `.for-ai-local/feedback-preview-resize/`. The change
is local on `codex/grid-zero-axes`. The real-media comparison with Classic
remains open.

## Grid cursor size — 2026-12-09

- [x] Set Cursor Size under Flubber & Controls → More → Grid appearance to
  default to 2.0 with a 0.5–20.0 slider range and 0.1 increments. Reopening
  feedback settings preserved 87.234 exactly until the slider was edited.
- [x] Passed all 1,129 Node tests, SurveyJS checks, both frontend builds,
  Rust formatting, and the locked Windows release build. The historical
  canonical fixtures still reproduce their existing bytes and hashes.
- [x] Inspected eight Chrome states and seven installed WebView states from
  320×480 through 1480×960. Pretext, expanded Grid appearance, and overflow
  checks passed. Verified the accessible slider, keyboard endpoints, and
  the installed grid preview at 0.5 and 87.234.
- [x] Installed the unsigned x64 NSIS update for the source in `3474e25`.
  Setup exited 0 and its SHA-256 begins `19227538F9D591D8`. The installed
  executable matched the release build apart from the Tauri NSIS marker.
  A normal launch confirmed the slider at 2.0 with a 0.5–20.0 range. Ledger
  was left open on More.

Evidence is under `.for-ai-local/cursor-size/`. The product commit is local
on `codex/grid-zero-axes`. Checked Classic `b1e09d6` and Runner `9fb964a`.
Their readers still reject cursor sizes below 2.0. The real-media comparison
with Classic remains open.

## Input Controls ledger — 2026-12-09

- [x] Moved the device, custom bindings, and live input test into Input
  Controls immediately after Screen & Layout. Continue opens Flubber &
  Controls, where Confirm settings accepts the existing P5 contribution.
  A browser recipe with two synthetic videos saved and reopened as version 6
  with the WASD preset and all four bindings.
- [x] All 1,130 Node tests, SurveyJS checks, both frontend builds, Rust
  formatting, and the locked Windows release build passed. Inspected 29
  browser states from 320×480 through 1480×960 and 16 states each in the build
  and installed WebViews from 900×640 through 1480×960. Pretext, pagination,
  disclosure layout, focus, and overflow checks passed. Chrome captured a
  custom key and moved and reset the live test. The Windows WebView reached
  the native capture and test states. Synthetic keys did not complete native
  capture, so physical-device input remains unverified.
- [x] Installed the unsigned x64 NSIS update built from `3474e25` plus this
  change. Setup exited 0, the installer SHA-256 begins `E4E45A72F0163BF0`,
  and the installed executable matched the release build byte for byte.
  A normal launch showed all six ledgers, opened Input Controls, and left
  Ledger running there.

Evidence is under `.for-ai-local/input-ledger/`. The change is local on
`codex/grid-zero-axes`. The real-media comparison with Classic remains open.

## Response tab in Input Controls — 2026-12-09

- [x] Moved Response beside Input in the Input Controls ledger. Verified
  keyboard navigation and independent tab selection in Input Controls and
  Flubber & Controls. Authored, saved, and reopened a version 6 browser recipe
  with a 2.5-second Continuous response edited from the moved tab.
- [x] All 1,130 Node tests, SurveyJS checks, both frontend builds, Rust
  formatting, and the locked Windows release build passed. Inspected 33
  browser states from 320×480 through 1480×960 and 18 installed WebView states
  from 900×640 through 1480×960. Pretext fit, pagination, focus, and overflow
  checks passed for the tested Input and Response states.
- [x] Installed the unsigned x64 NSIS update built from `9ddf500` plus this
  change. Setup exited 0, the installer SHA-256 begins `7C69584142E65BC6`,
  and the installed executable matched the release build apart from the
  Tauri NSIS marker. A normal launch verified all six ledgers and left
  Ledger open on Input Controls → Response.

Evidence is under `.for-ai-local/response-ledger/`. The change is local on
`codex/grid-zero-axes`.

## Live input test Stepwise increments — 2026-12-09

- [x] Reproduced +0.100 after one Right press with 100 steps per side.
  The live test and preview now share the configured Stepwise grid math.
  Tested +0.010 right and −0.010 down with 201×201, and +0.020 right and
  +0.005 up with 101×401 in Chrome and the installed Windows WebView.
  Simulated native observations checked gamepad movement and keyboard
  deduplication. The digital binding still stored its legacy 0.1.
- [x] All 1,131 Node tests, both frontend builds, Rust formatting, and the
  locked Windows release build passed. Inspected five browser and three
  installed WebView states from 320×480 through 1480×960. Pretext, expanded
  Live input test, and overflow checks passed. Windows layout was inspected
  separately from automated keyboard input because the latter triggered
  the native window-focus guard in the test session.
- [x] After the user closed Ledger, installed the unsigned x64 NSIS update
  built from `b5c3dab` plus this change. Setup exited 0, the installer hash
  begins `74F221DD59F86E0B`, and the installed executable matched the release
  build apart from the Tauri NSIS marker. A normal launch verified all six
  ledgers and left the app open on Input Controls.

Evidence is under `.for-ai-local/live-test-step/`. The change is local on
`codex/grid-zero-axes`.

## Live input test held repeat — 2026-12-09

- [x] Reproduced a held Right key stopping at +0.010. The Stepwise Live input
  test now drives the existing response simulator with press and release
  edges. Chrome and the installed WebView advanced to +0.020 at the 500 ms
  interval, respected a 1,200 ms interval, and stopped on release or focus
  loss. Require separate presses advanced once during a hold.
- [x] Both frontend builds, Rust formatting, and the locked Windows build
  passed. The full Node run passed 1,130 tests. Its one browser runtime timing
  failure passed on an isolated retry. Inspected four Chrome and three
  installed WebView states. Pretext, expanded test, and overflow checks passed.
- [x] Restarted Ledger with user authorization and installed the x64 NSIS
  update based on `bf6df9b`. Setup exited 0 and the installer hash begins
  `C875F9E3F79449AD`. Installed bytes matched the release build apart from the
  expected NSIS marker. A normal launch verified all six ledgers and left
  Ledger open on Input Controls.

Evidence is under `.for-ai-local/live-test-repeat/`. The change is local on
`codex/grid-zero-axes`.

## Repeat interval slider range — 2026-12-09

- [x] Set the slider to 5–3,000 ms in 5 ms increments with a 50 ms default.
  Ledger accepts whole milliseconds from 5 through the historical limit of
  5,000. Verified keyboard endpoints, an exact 1.005 s readout, and that
  restoring 4.501 s preserves the value until the slider is edited.
- [x] All 1,133 Node tests, both frontend builds, Rust formatting, and the
  locked Windows release build passed. A synthetic version 6 recipe saved
  at 5 ms reopened in Chrome and through the installed app’s Windows picker.
  Inspected 13 browser and 10 installed WebView states. Text fit, focus,
  pagination, and overflow checks passed.
- [x] Installed the x64 NSIS update based on `d9bf015` after the user
  authorized the restart. Setup exited 0 and its SHA-256 begins
  `FEED04919AD1A2CA`. Installed bytes matched the release build apart from
  the NSIS marker. Ledger remains open on Input Controls → Response.

The separate Runner checkout at `b6f58dc` still requires at least 500 ms.
This includes recipes with the new 50 ms default. Evidence is under
`.for-ai-local/repeat-interval-slider/`. The change is local on
`codex/grid-zero-axes`.

## Live input test Continuous holds — 2026-12-09

- [x] Reproduced a held Right arrow stopping at +0.100 in the browser.
  Routed authored Continuous input through the response simulator. With a
  1,000 ms full span, a single Right press reached +0.592 in Chrome and
  +0.579 in the installed WebView after approximately 310 ms. Both reached
  +1 on a longer hold, stopped on release and focus loss, and accepted a
  fresh press after focus returned. Stepwise separate presses moved once.
- [x] Browser and desktop frontend builds, Rust formatting, and the locked
  Windows release build passed. The full Node run passed 1,132 tests and
  one browser runtime timing test passed on an isolated retry. Inspected
  four Chrome and three installed WebView states from 320 × 480 through
  1,480 × 960. Expanded Live input test, text fit, and overflow checks passed.
- [x] Restarted Ledger with user authorization and installed the x64 NSIS
  update from `5e28227` with the Continuous fix (`app.js` blob `a32d8f7`).
  Setup exited 0 and its SHA-256 begins `D18B0BC51911D3DA`. The installed
  executable matched the release build apart from the expected NSIS marker.
  The normal launch responded with all six ledgers and remained open on
  Input Controls.

Evidence is under `.for-ai-local/live-test-continuous/`. The change is local
on `codex/grid-zero-axes`.

## Visual Feedback Preview default size — 2026-12-11

- [x] The preview window now opens at 182×182 logical pixels, 30% smaller
  than the previous 260×260 default, keeping the 120×120 minimum and the
  1:1 client area during edge and corner drags.
- [x] All 1,133 Node tests, SurveyJS checks, both frontend builds, Rust
  formatting, both locked `cargo check` profiles, and the hidden CLI build
  passed. The unsigned x64 NSIS installer built from `3b712e4` plus this
  change exited 0 and its SHA-256 begins `6A55EEF2B22A7EA2`. The installed
  executable matched the release build apart from the Tauri NSIS marker.
- [x] At the laptop's 125% display scale the installed window measured
  228×228 physical pixels (182.4 logical), and the installed WebView
  rendered both Flubber and Affect Grid at 183×183 CSS pixels. All rendered
  checks passed containment and overflow; the preview has no visible text or
  accordion controls. Corner, edge, center and regrowth drags kept the 1:1
  client area at every sampled point and anchored the opposite edge.
- [x] A normal launch showed the preview and all five Ledger sections, and
  Ledger was left running. The laptop's Windows build toolchain (Rust
  1.96.0, VS 2022 Build Tools, Node 26.13.0, pnpm 12.18.0) had been removed
  since the 2026-12-09 build and was restored with user authorization.

Evidence is under `.for-ai-local/preview-default-size/`. The change is local
on `codex/grid-zero-axes`.

## Ledger rename to Visual Feedback — 2026-12-11

- [x] The feedback ledger (previously "Flubber & Controls") now displays as
  "Visual Feedback" in the rail tab and sheet header, the Input Controls
  continue button's accessible name ("Continue to Visual Feedback"), the
  Review issue group for P5, the XR layout field help, the UI tests, and
  `docs/ui-layout.md`. Display-only: normalized settings, schema dispatch,
  and recipe bytes are unchanged; no questionnaire wording, codes, or
  citations were touched.
- [x] All 1,133 Node tests, SurveyJS checks, both frontend builds, Rust
  formatting, and the unsigned x64 NSIS installer built from `98605c7`
  passed. The installer SHA-256 begins `DEDFD9E110D65CF4`, and the installed
  executable matched the release build apart from the Tauri NSIS marker.
- [x] Rendered verification inspected 11 browser states (320×480 through
  1,480×960) and 7 WebView and installed-laptop states (900×640 through
  1,480×960): the rail tab, the "Visual Feedback" sheet header, the renamed
  continue button, and the "Visual Feedback" P5 issue group. All Pretext fit,
  overflow, and ArrowDown/End/Home keyboard navigation checks passed; a
  4× zoom ruled out visible ink clipping on the review header's font-metric
  ascent overhang.
- [x] A normal launch of the installed app showed all six ledger sections,
  including "Visual Feedback", and Ledger was left running.

Evidence is under `.for-ai-local/ledger-rename/`. The change is local on
`codex/grid-zero-axes`.

## Dropdown click audit — 2026-12-12

- [x] Tested 48 dropdown checks across all Ledger sections, including advanced
  feedback and questionnaire controls, with an isolated draft and existing
  synthetic catalogue and questionnaire fixtures. The current Chrome build
  opened the option lists in all 48 checks at 1280×860.
- [x] Verified the installed Windows build from `02c69e2` with Windows pointer
  clicks at 1280×800 and 125% display scaling. The option list stayed open in
  36 checks. Twelve closed immediately or too quickly to use: Geometry units,
  Reference method, both Inspect video fit menus, all six Driven By menus,
  Presentation target, and Affect sampling window. Repeated clicks on both the
  center and chevron reproduced the core failures. The separate stimulus
  suggestion list showed three options when clicked on the focused field's
  arrow, verified from the Windows screen capture.
- [x] Defer Ledger page measurement while a native dropdown is open. The
  regression test verifies that queued measurement resumes after dismissal.
  All 48 click checks passed in both the updated Windows installation and
  Chrome. Escape preserved the selection, and keyboard selection of Desktop
  screen worked in both.
- [x] Passed all 1,134 Node tests, SurveyJS checks, both frontend builds, Rust
  formatting, and the locked Windows build. Inspected rendered popups and
  passed Pretext fit, accordion and overflow measurements in 15 browser states
  from 320×480 through 1480×960 and nine states each in the build and installed
  WebViews from 900×640 through 1480×800.
- [x] Installed the x64 NSIS update based on `02c69e2` with layout source blob
  `67004ec`. Setup exited 0, the installer hash begins `1DFC9E34A9BFCDED`,
  and the installed executable matched the release build apart from the Tauri
  NSIS marker. With a clean PATH, Ledger probed a synthetic MP4 and converted a
  WebM. A normal launch showed all six ledgers and was left running.

The original audit and fix evidence are under `.for-ai-local/dropdown-audit/`
and `.for-ai-local/dropdown-fix/`. The fix is local on `codex/grid-zero-axes`.

## Input Controls confirmation — 2026-12-12

- [x] Replaced Continue with Confirm layer for the Input and Response tabs.
  Confirmation opens Visual Feedback and marks the Input Controls rail tab.
  Changes to either tab re-lock final JSON export. Review & Export links back
  to the layer, and an opened, unedited recipe can still be copied byte for byte.
- [x] All 1,135 Node tests, SurveyJS checks, both frontend builds, and Rust
  formatting passed. The browser save-and-reopen fixture passed 88 checks,
  including export blocked by Input Controls alone, reconfirmation, and three
  byte-identical saves. The installed WebView confirmed the same export gate
  and adopted the generated JSON using a synthetic file writer.
- [x] Measured 16 browser, 11 build WebView, and 12 installed WebView states.
  Inspected 19 screenshots across 320 × 480 to 1480 × 960 in Chrome and
  900 × 640 to 1480 × 800 in WebView. Pretext fitting, the expanded Live input
  test, keyboard activation and focus, and overflow checks passed.
- [x] Installed the locked Windows x64 NSIS build from `f2eceea` plus this
  change (`app.js` blob `8e2d36c`). Setup exited 0, the installer SHA-256
  begins `5830E3151866649C`, and installed `0.4.0-alpha.1` matched the build
  apart from the Tauri NSIS marker. With a clean PATH, the installed app probed
  a synthetic MP4 and converted a WebM. The normal launch responded with all
  six ledgers and was left open on Input Controls with Confirm layer available.

Evidence is under `.for-ai-local/input-confirmation/`. The change is local on
`codex/grid-zero-axes`.

## Affect Grid preview consistency — 2026-12-12

- [x] Stepwise and Continuous show the same center axes and cursor, with no
  interior grid lines in the floating preview or trial layout. The response
  simulator shows Stepwise cells and their active position.
- [x] All 1,135 Node tests, SurveyJS checks, and both frontend builds passed.
  Inspected eight Chrome, four build WebView, and four installed WebView states.
  The floating preview matched pixel for pixel across modes at 120, 182, and
  360 CSS px in Chrome and 183 CSS px in WebView. The rendered feedback passed
  containment checks. Pretext and accordion checks were inapplicable to the SVG.
- [x] Installed the locked Windows x64 NSIS build from `0bf798e` with this
  change (`preview.js` blob `7cb598b`). Setup exited 0, the installer hash
  begins `9A9FFFF2D7D071B6`, and installed `0.4.0-alpha.1` matched the build
  apart from the Tauri NSIS marker. With a clean PATH, Ledger probed a
  synthetic MP4 and converted a WebM. Normal launch showed all six ledgers
  and the app was left running.

Evidence is under `.for-ai-local/affect-grid-display/`. The change is local
on `codex/grid-zero-axes`.

## Smaller Visual Feedback Preview — 2026-12-12

- [x] Reduced both requested dimensions by 30%, from 182 to 127.4 logical
  pixels on desktop and from 280 to 196 CSS pixels in the browser. The Windows
  window reapplies the requested size after creation so the startup client area
  stays square below the system's initial width limit.
- [x] All 1,136 Node tests, SurveyJS checks, both frontend builds and Rust
  formatting passed. Inspected both feedback modes in Chrome at 200 × 206 CSS
  pixels and in the rebuilt WebView at 128 × 128 CSS pixels. Both SVGs fit
  without overflow. Pretext and accordion checks were inapplicable.
- [x] Both Windows builds opened the preview at 159 × 159 physical pixels on
  the 125% display. The installed WebView rendered both modes at 128 × 128 CSS
  pixels without overflow. Corner and edge drags preserved the square and the
  anchored edges. Center dragging moved it at its current size. The installed
  check completed when it tested regrowth before moving the window. An edge
  drag reached 166 × 166 physical pixels when shrunk on this display.
- [x] Installed the locked Windows x64 NSIS build from `4b5f72c` plus the
  preview change (`lib.rs` blob `b922272`, browser adapter blob `ec26b68`).
  Setup exited 0, the installer SHA-256 begins `9C5BB5E2BA4C2491`, and the
  installed `0.4.0-alpha.1` matched the build apart from the Tauri NSIS marker.
  The normal launch responded with all six ledgers and was left running with
  the preview open. With a clean PATH, the installed media tools probed a
  synthetic MP4 and converted a WebM. The separate GUI media check stopped
  when its synthetic folder dialog did not receive focus.

Evidence is under `.for-ai-local/preview-default-30-percent/`. The change is
local on `codex/grid-zero-axes`.

## Screen & Layout frame explanation — 2026-12-12

- [x] Traced the solid feedback viewport and dotted maximum animation frame
  through the layout view, feedback bounds calculation, and fit warnings at
  `bedeced` on `codex/grid-zero-axes`. All 41 focused feedback-envelope,
  desktop-layout, and Screen & Layout tests passed. This was a source check.

## Workspace & Libraries table — 2026-12-12

- [x] Removed Protocol use and its legacy schedule count from the video table.
  The empty state spans the four remaining columns, including row actions.
- [x] All 1,136 Node tests, SurveyJS checks, and both frontend builds passed.
  Inspected six browser states from 320 × 480 to 1480 × 960 using an empty
  library and a synthetic catalogue with a long filename. Header Pretext
  fitting, accessible table and Remove button names, keyboard focus, and
  overflow checks passed. The table uses no stretch accordion.
  At 320 × 480 the existing pagination scales the table to fit.
- [x] Inspected the installed WebView's empty table at 1280 × 860 and
  populated table at 900 × 640, 1280 × 800, and 1480 × 960. The same geometry
  and accessibility checks passed with a synthetic catalogue.
- [x] Installed the locked Windows x64 NSIS build from `bedeced` with
  `app.js` blob `fe16c62` and `ui-view.js` blob `ca50e8f`. Setup exited 0,
  the installer SHA-256 begins `9CD456C323C1518B`, and the installed
  `0.4.0-alpha.1` matched the build apart from the Tauri NSIS marker. With a
  clean PATH, the bundled tools probed a synthetic MP4 and converted a WebM.
  The normal launch responded with all six ledgers and was left open on
  Workspace & Libraries with the four expected table columns.

Evidence is under `.for-ai-local/protocol-use-column/`. The change is local on
`codex/grid-zero-axes`, based on `bedeced`.

## Confirm Workspace & Libraries after Load JSON — 2026-12-12

- [x] Reproduced the failure in the installed app using a previously saved
  recipe and two matching synthetic videos. Confirm layer left P1 invalid
  because the restored declarations still needed verification.
- [x] Confirm layer now rescans the selected directory, verifies the exact
  saved catalogue, and opens Stimulus Presentation Order. A missing directory
  or a mismatch keeps the user on Workspace & Libraries with an error.
- [x] All 1,137 Node tests, the 90-check browser save-and-reopen fixture,
  SurveyJS checks and both frontend builds passed. Chrome confirmed the exact
  two-video catalogue using Enter, focused the next ledger and kept the
  unchanged recipe eligible for an exact copy. Removing one synthetic video
  blocked confirmation. After restoring its bytes, the retry advanced.
- [x] Inspected eight Chrome states from 320 × 480 to 1480 × 960. The
  headings, confirmation control and page bounds passed the rendered checks.
  The affected states use no stretch accordion.
- [x] Inspected six rebuilt and six installed WebView states from 900 × 640
  to 1480 × 960. Both ledgers passed heading fit and overflow checks.
- [x] Installed the locked Windows x64 NSIS build from `7709698` with
  `app.js` blob `f4c8d00` and `native-bridge.js` blob `74a24f4`. Setup
  exited 0, the installer SHA-256 begins `01E6136A1EE92284`, and installed
  `0.4.0-alpha.1` matched the build apart from its three-byte NSIS marker.
  With a clean PATH, the installed app confirmed the reopened two-video
  recipe and focused Stimulus Presentation Order. The recipe and videos
  matched their original hashes. The bundled media tools probed an MP4 and
  converted a WebM. Normal launch showed all six ledgers and remained open.

Evidence is under `.for-ai-local/workspace-json-confirmation/`. Source is based
on `7709698` on `codex/grid-zero-axes`.

## Screen & Layout confirmation reproduction — 2026-12-14

- [x] Tested installed Windows Ledger 0.4.0-alpha.1 with an isolated synthetic
  draft. Confirming Screen & Layout, Input Controls and Visual Feedback in
  sequence preserved the Screen & Layout checkmark when no fields were edited.
- [x] Used the Response tab in Input Controls to change Steps each side of zero
  from 10 to 11. The Screen & Layout checkmark disappeared on the edit, before
  the next confirmation click, although the layout fields, resolved geometry
  and maximum feedback bounds stayed identical. Confirming Input Controls and
  Visual Feedback left Screen & Layout unconfirmed. Confirming Screen & Layout
  again restored its checkmark without further edits.

At local HEAD `b92130f` on `codex/grid-zero-axes`, Screen & Layout observes
the full feedback settings revision, which advances when the response grid
changes. This task reproduced the behavior and changed no product code.
The installed-app receipt and before/after screenshots are under
`.for-ai-local/screen-layout-reconfirmation/`.

## Screen & Layout confirmation fix — 2026-12-14

- [x] Screen & Layout keeps its explicit confirmation when later edits
  preserve the resolved feedback bounds. It still checks current dependency
  revisions and requires reconfirmation when the bounds change.
- [x] The new regression failed before the fix. All 1,138 Node tests, the
  88-check browser save-and-reopen fixture, SurveyJS checks, both frontend
  builds and Rust formatting passed.
- [x] Chrome, the rebuilt WebView and the installed WebView kept the
  Screen & Layout checkmark after changing Response steps from 10 to 11
  and confirming Input Controls and Visual Feedback. Hiding feedback
  changed the bounds and cleared the checkmark. Reconfirming Screen &
  Layout restored it. Pretext and overflow checks passed in 21 inspected
  states across 900 × 640, 1280 × 800 and 1480 × 960 CSS pixels.
- [x] Installed the locked Windows x64 NSIS build matching commit `bed9412`.
  Setup exited 0, the installer SHA-256 begins `94FEF47361527AF1`, and the
  installed `0.4.0-alpha.1` executable matched the bundled build byte for
  byte. Bundled tools probed a synthetic MP4 and converted a WebM with a
  clean PATH. A normal launch exposed all six Ledger sections, responded,
  and was left running.

The product fix is local on `codex/grid-zero-axes`. Evidence is under
`.for-ai-local/screen-layout-reconfirmation/`.

## Visual Feedback tab organization — 2026-12-14

- [x] Renamed Look to Appearance and More to Advanced settings. Appearance
  now holds Flubber outline, Grid appearance, and Other colors. Legacy
  package layout and Flubber–Affect Mapping remain in Advanced settings.
- [x] All 1,138 Node tests and the SurveyJS checks passed. Chrome checked
  27 rendered states from 320 × 480 to 1480 × 960, including 568 × 360.
  The three tab labels, all expanded groups, pagination, keyboard
  navigation, and the hexadecimal color input passed. Four additional
  states passed simulated 200% zoom and user text-spacing checks.
- [x] The browser and desktop frontend builds passed. The rebuilt and
  installed WebViews each passed 17 rendered states from 900 × 640 to
  1480 × 960. The installed app loaded the same built frontend assets.
- [x] Installed the locked Windows x64 NSIS build for source commit
  `c142ec6`. Setup exited 0 and its SHA-256 begins `A5E11E54408D7147`.
  The installed `0.4.0-alpha.1` executable matched the verified build byte
  for byte. With a clean PATH, the installed tools probed a synthetic MP4
  and converted a WebM. Normal launch exposed all six Ledger sections and
  was left open on Visual Feedback with Appearance, Colors, and Advanced
  settings visible.

Evidence is under `.for-ai-local/feedback-tab-organization/`. The product
commit is local on `codex/grid-zero-axes`.

## Flubber settings disclosure — 2026-12-14

- [x] Renamed Flubber outline to Flubber settings under Appearance. The
  disclosure now contains both outline controls and Show Halo, Halo
  width (%), Fade halo outward, and Gradient steepness.
- [x] All 1,138 Node tests, the SurveyJS checks, and both frontend
  builds passed. Chrome checked 14 rendered states from 320 × 480 to
  1480 × 960, including simulated 200% zoom and increased text spacing.
  Keyboard expansion and collapse kept focus on the disclosure. The
  feedback contribution received the moved controls' edits. The compact
  browser layout fits the complete disclosure on a single page.
- [x] The rebuilt WebView passed six states across 900 × 640, 1280 × 800,
  and 1480 × 960. The disclosure, the feedback contribution, keyboard
  focus, Pretext fit, and overflow checks passed.
- [x] Installed the locked Windows x64 NSIS build for commit `b4f6c08`.
  Setup exited 0 and its SHA-256 begins `23C1201804FE6FC7`. The installed
  `0.4.0-alpha.1` executable matched the verified bundle byte for byte.
  The installed WebView passed the same six rendered states. With a
  clean PATH, the bundled tools probed a synthetic MP4 and converted a
  WebM. Normal launch exposed all six Ledger sections and stayed open
  on Visual Feedback with Flubber settings visible.

Evidence is under `.for-ai-local/flubber-settings-group/`. The product
commit is local on `codex/grid-zero-axes`.

## Affect Grid settings disclosure — 2026-12-14

- [x] Renamed Grid appearance to Affect Grid settings under Appearance.
  Cursor Size follows Grid Line Thickness, and Show Outline follows
  Outline Thickness.
- [x] Chrome passed 12 rendered states across 320 × 480 to 1480 × 960,
  including simulated 200% zoom and increased text spacing. Visual and
  keyboard order agreed, and edits to Cursor Size and Show Outline
  reached the feedback contribution.
- [x] All 1,138 Node tests, the SurveyJS checks, and both frontend builds
  passed. The rebuilt WebView passed six checks at 900 × 640,
  1280 × 800, and 1480 × 960.
- [x] Installed the locked Windows x64 NSIS build for commit `d0d8dce`.
  Setup exited 0 and its SHA-256 begins `766C5A4253D50457`. The installed
  `0.4.0-alpha.1` executable matched the verified bundle byte for byte.
  The installed WebView passed the same six rendered states. With a
  clean PATH, the bundled tools probed a synthetic MP4 and converted a
  WebM. Normal launch exposed all six Ledger sections and stayed open
  with Affect Grid settings expanded and both moved controls visible.

Evidence is under `.for-ai-local/affect-grid-settings/`. The product
commit is local on `codex/grid-zero-axes`.

## Affect Grid outline control order — 2026-12-14

- [x] Moved Show Outline immediately before Outline Thickness in Affect
  Grid settings. The existing markup test checks the four-control order.
- [x] Chrome passed 12 rendered states across 320 × 480 to 1480 × 960,
  including simulated 200% zoom and increased text spacing. Visual and
  keyboard order agreed, and edits to both outline controls reached the
  feedback contribution.
- [x] All 1,138 Node tests, the SurveyJS checks, and both frontend builds
  passed. The rebuilt WebView passed six checks at 900 × 640,
  1280 × 800, and 1480 × 960.
- [x] Installed the locked Windows x64 NSIS build for commit `7c3c4d8`.
  Setup exited 0 and its SHA-256 begins `49BE35249EB1E90B`. The installed
  `0.4.0-alpha.1` executable matched the verified bundle byte for byte.
  The installed WebView passed six checks with Show Outline followed by
  Outline Thickness. Bundled tools probed a synthetic MP4 and converted
  a WebM with a clean PATH. Normal launch remained on Affect Grid settings
  with both outline controls visible.

Evidence is under `.for-ai-local/affect-grid-outline-order/`. The product
commit is local on `codex/grid-zero-axes`.

## Affect Grid quadrant lines and outline — 2026-12-14

- [x] Keep the perimeter and center lines visible with Show Outline off.
  Outline color and Outline Thickness style the optional stroke along those
  same lines. Grid Line Thickness controls all six segments in CSS pixels.
  Checked the matching setting fields in Classic `f380740` and Runner
  `d43470b`. The Ledger change is confined to preview rendering.
- [x] All 1,138 Node tests, the SurveyJS checks, both frontend builds, and
  Rust formatting passed. Chrome checked 27 preview states and 14 settings
  layouts. The rebuilt and installed WebViews each checked 17 preview states
  and eight layouts, including the 120 × 120 preview and the 900 × 640
  settings sheet. Pixel measurements verified the live color, width, and
  outline changes. Pretext, accordion, and overflow checks passed. The two
  maximum stroke widths crowd the quadrants at the smallest preview size.
- [x] Installed the locked Windows x64 NSIS build for `f449586`.
  Setup exited 0 and its SHA-256 begins `B7806056757E66A8`.
  The installed `0.4.0-alpha.1` executable matched the bundle
  apart from the three-byte NSIS marker. Bundled tools probed a synthetic MP4 and converted a WebM with
  a clean PATH. Normal launch exposed all six Ledger sections and stayed
  open on Visual Feedback.

Evidence is under `.for-ai-local/affect-grid-quadrants/`. The product
commit is local on `codex/grid-zero-axes`.

## Affect Grid cursor outline — 2026-12-14

- [x] Apply Show Outline, Outline color, and Outline Thickness to the
  Affect Grid cursor. Draw the outline outside the cursor fill so the
  Cursor color stays visible. The Ledger change is confined to preview
  rendering. Checked the matching cursor paths in Classic `f380740`
  and Runner `d43470b`.
- [x] All 1,138 Node tests, the SurveyJS checks, both frontend builds, and
  Rust formatting passed. Chrome checked 27 preview states and 14 settings
  layouts. The rebuilt and installed WebViews each checked 17 preview states
  and eight layouts, including the 120 × 120 preview and the 900 × 640
  settings sheet. Pixel measurements verified the cursor fill, outline
  colors, and thickness changes in Continuous and Stepwise. Both zero
  thickness and Show Outline off hide the cursor outline. Pretext,
  accordion, and overflow checks passed.
- [x] Installed the locked Windows x64 NSIS build for `5c09788`.
  Setup exited 0 and its SHA-256 begins `5E6C22A0EFEEC2CE`.
  The installed `0.4.0-alpha.1` executable matched the bundle
  apart from the three-byte NSIS marker. Bundled tools probed a synthetic MP4 and converted a WebM with
  a clean PATH. Normal launch exposed all six Ledger sections and stayed
  open on Visual Feedback.

Evidence is under `.for-ai-local/affect-grid-cursor-outline/`. The product
commit is local on `codex/grid-zero-axes`.

## Saved Affect Grid color — 2026-12-14

- [x] Add Grid color under Other colors. Live edits and Reset update the
  preview. A custom color saves as P5 v3 and reopens into both color
  controls. Existing P5 v2 recipes remain readable and keep their white
  Ledger grid lines. Checked the older Classic reader at `f380740`,
  which rejects P5 v3. This release adds support to Ledger and Runner.
- [x] All 1,140 Node tests, the SurveyJS checks, both frontend builds, and
  Rust formatting passed. Chrome checked 27 preview states and 14 settings
  layouts. The rebuilt and installed WebViews each checked 17 preview states
  and eight layouts, including the 120 × 120 preview and the 900 × 640
  settings sheet. Pixel measurements verified grid color in Continuous
  and Stepwise previews. Pretext, accordion, and overflow checks passed.
- [x] Reopened saved Master6 recipes and verified their exact selected color
  in the installed Runner's nonrecording video preview in both response
  modes. Runner change is local at `ac99aad`. Compatibility, save/reopen,
  Runner rendering and native validation receipts are in the evidence folder.
- [x] Installed the locked Windows x64 NSIS build for `8eb521e`.
  Setup exited 0 and its SHA-256 begins `35C3358D2F96873E`.
  The installed `0.4.0-alpha.1` executable matched the bundle
  apart from the three-byte NSIS marker. Bundled tools probed a synthetic MP4 and converted a WebM with
  a clean PATH. Normal launch exposed all six Ledger sections and stayed
  open on Visual Feedback.

Evidence is under `.for-ai-local/affect-grid-color/`. The product
commit is local on `codex/grid-zero-axes`.

## Stimulus Presentation Order readiness — 2026-12-15

- [x] Reproduced the Windows bug after confirming Workspace & Libraries.
  The table accepted edits while its status still asked for confirmation.
  The status now follows the verified catalogue and names Workspace &
  Libraries when verification is needed. Product commit `c91ec5e` is local
  on `codex/grid-zero-axes`.
- [x] All 1,141 Node tests, the SurveyJS checks, and both frontend builds
  passed. Inspected 13 Chrome layouts from 320 × 480 to 1480 × 960 and
  seven layouts each for the rebuilt and installed WebViews at 900 × 640,
  1280 × 800, and 1480 × 960. Pretext fit, pagination and overflow passed.
  Space activated the workspace link. Each target verified two fixture
  videos, showed their count, and accepted an edited presentation order.
- [x] Installed the locked Windows x64 NSIS build for `c91ec5e`. Setup
  exited 0 and its SHA-256 begins `72EA0226D273C096`. The installed
  `0.4.0-alpha.1` executable matched the release apart from Tauri's
  three-byte NSIS marker. Verified the installed bytes with real synthetic
  MP4s in an isolated Planner workspace. Bundled tools probed a synthetic
  MP4 and converted a WebM with a clean PATH. Relaunched the normal installed
  Planner, verified all six layers through Windows UI Automation, and left
  it running.

Evidence is under `.for-ai-local/stimulus-order-status/`.

## Save final JSON in the open draft — 2026-12-15

- [x] Observed six of six confirmations and a disabled Save final JSON
  button on page 2 of Review & Export in the installed Planner. Page 1
  showed an unset Presentation target. Opened page 1 so the researcher
  can choose the target for this study.
- [ ] Check that the selected target permits saving the draft.

## Colors under Flubber–Affect Mapping — 2026-12-15

- [x] Replaced the Visual Feedback Colors tab with a collapsed Colors
  disclosure after the Flubber–Affect Mapping controls in Advanced settings.
  The disclosure contains the 2D affect map and directional color editors.
- [x] All 1,141 Node tests, the SurveyJS checks, and both frontend builds
  passed. Chrome checked 20 layouts from 320 × 480 to 1480 × 960 CSS pixels,
  including a long custom label, simulated 200% zoom, and increased text
  spacing. Short layouts paginated the expanded controls at full text size.
- [x] The rebuilt Windows WebView passed 11 states from 900 × 640 to
  1480 × 960. Both targets passed Pretext and overflow checks, keyboard
  expansion and collapse, color edits, and color-dialog focus restoration.
- [x] Installed Windows x64 NSIS from `fafbbbe` with source tree `db93999`,
  committed as `6939871` on `codex/grid-zero-axes`. Setup exited 0 and its
  SHA-256 begins `DA20B8F91E99C032`. The installed `0.4.0-alpha.1` executable
  matched the build apart from Tauri's three-byte NSIS marker. The installed
  WebView passed the same 11 checks. The bundled media tools probed a
  synthetic MP4 and converted a WebM with a clean PATH. The normal Planner
  launch responded and stayed open with Colors expanded and the map visible.

Evidence is under `.for-ai-local/feedback-colors-disclosure/`.

## Readable recipe JSON — 2026-12-15

- [x] Fresh version 6 exports use two-space indentation. Ledger and Runner
  validate compact, LF and CRLF manifests against the same canonical tokens.
  Semantic hashes still bind recipe content. Receipts and history use the
  exact file bytes. Historical versions and exact-copy behavior are preserved.
- [x] All 1,141 Ledger Node tests and all 275 Runner Node tests passed.
  The Ledger suite passed at reduced concurrency after a CLI timing test
  exceeded its deadline during the first run. SurveyJS, both Ledger frontend
  builds and the Runner browser build passed. Chrome saved a 403-line recipe
  from two synthetic MP4s and reopened its CRLF copy. The UI evidence hook
  recorded the format-only skip for code with no rendered changes.
- [x] All 29 native recipe tests passed on Windows. The tests cover exact
  source-byte receipts, compact and formatted manifests with questionnaire
  assets, historical formats, duplicate keys and content tampering.
- [x] Installed the locked Windows x64 Ledger build from `c79c524`. Setup
  exited 0 and its SHA-256 begins `44B0D419EB6FAD63`. Installed
  `0.4.0-alpha.1` matched the packaged executable byte for byte. With an
  isolated synthetic workspace, the installed bytes saved a 409-line recipe
  and reopened its CRLF equivalent through the real file dialogs. Bundled
  FFmpeg and ffprobe passed the clean-PATH checks. A normal Ledger launch
  responded with all six sections and remained open.
- [x] Runner's JavaScript reader produced the same plan from the exact
  installed Ledger export, its compact form and its CRLF form.
- [x] Installed desktop Runner loaded the exact Ledger export and its compact
  and CRLF forms. Its native planner returned identical selections and one
  ordered stimulus step across all three files. The receipts identified each
  file by its own byte SHA-256.

Classic `b1e09d6` still requires compact JSON. The Ledger and Runner changes
are local on `codex/grid-zero-axes` and `codex/mp4-chrome-qualification`.
Evidence is under `.for-ai-local/recipe-json-format/` in each repo.

## Appearance by feedback type — 2026-12-15

- [x] Visual Feedback disables the other renderer's Appearance disclosure
  and color inputs, including hex entry and Reset. Changing renderer
  closes the inactive disclosure and retains both renderers' values.
- [x] Frozen dependency install, SurveyJS checks, both frontend builds
  and all 1,141 Node tests passed. Chrome passed 30 rendered states from
  320 × 480 to 1480 × 960, including pointer and keyboard activation,
  disabled-state accessibility, color edits, and restored v1 and v3
  settings. The narrow browser layout scales some expanded groups by the
  same amounts as the source baseline.
- [x] Built the locked Windows x64 NSIS installer from source tree `0d59366`
  based on `29491f3`. Setup exited 0 and its SHA-256 begins
  `FA51ACA2AD38DD3E`. Installed `0.4.0-alpha.1` matched the built executable
  apart from the three-byte NSIS marker. Both Windows WebViews passed 18
  rendered states from 900 × 640 to 1480 × 960. Bundled FFmpeg and ffprobe
  probed a synthetic MP4 and converted a WebM with a clean PATH. The normal
  installed launch responded and remains open on Visual Feedback.

Evidence is under `.for-ai-local/feedback-mode-appearance/`.

## Shared Outline color — 2026-12-15

- [x] Outline color is available in both visual feedback modes. In Other
  colors, Halo color now follows Idle color and precedes Outline color.
- [x] All 1,141 Node tests, SurveyJS checks and both frontend builds passed.
  Chrome passed 30 visual checks from 320 × 480 to 1480 × 960. Editing
  Outline color updated the Affect Grid preview, carried over to Flubber
  and reset successfully in Affect Grid. A restored Grid recipe kept its
  custom Outline color editable.
- [x] Built the locked Windows x64 NSIS installer from source tree `95ff1c5`
  based on `17e2c63`. Setup exited 0 and its SHA-256 begins
  `8E3EDB23210C21FF`. Installed `0.4.0-alpha.1` matched the built executable
  apart from the three-byte NSIS marker. Both Windows WebViews passed 18
  rendered states from 900 × 640 to 1480 × 960. Bundled FFmpeg and ffprobe
  passed the clean-PATH probe and conversion checks. The normal app remains
  open on Visual Feedback with Other colors expanded in the new order.

Evidence is under `.for-ai-local/feedback-shared-outline/`.

## Color disclosures — 2026-12-15

- [x] Appearance labels its color list Colors. Advanced settings labels
  the affect-map disclosure Color and places it immediately before
  Saturation, the last control group in Flubber–Affect Mapping.
- [x] All 1,141 Node tests, SurveyJS checks and both frontend builds passed.
  Chrome passed 30 visual checks from 320 × 480 to 1480 × 960, including
  keyboard expansion of both disclosures, resizing, color-dialog focus,
  and pagination with Color and Saturation expanded. Compact browser
  scaling matched the prior build.
- [x] Built the locked Windows x64 NSIS installer from source tree `07b9c31`
  based on `4a84eb1`. Setup exited 0 and its SHA-256 begins
  `4597A7BB6CEE43EF`. Installed `0.4.0-alpha.1` matched the built executable
  apart from the three-byte NSIS marker. Both Windows WebViews passed 17
  rendered states from 900 × 640 to 1480 × 960. The first built WebView
  run missed Color during page navigation. The rerun and installed checks
  reached it and completed the matrix. Bundled FFmpeg and ffprobe passed
  the clean-PATH probe and conversion checks. The normal app remains open
  to Advanced settings after verifying the labels and order in both tabs.

Evidence is under `.for-ai-local/feedback-color-order/`.

## Screen & Layout confirmation across later ledgers — 2026-12-15

- [x] Screen & Layout retains its explicit confirmation across Input Controls
  and Visual Feedback edits, including changes to painted bounds. An invalid
  feedback draft still blocks export. Screen & Layout and catalogue edits
  continue to require layout confirmation.
- [x] Reproduced the previous behavior with the regression test. All 1,141
  Node tests, SurveyJS checks, both frontend builds and 79 Chrome recipe codec
  assertions passed. Chrome saved and reopened a two-video synthetic recipe
  with WASD and hidden feedback using the original layout confirmation.
- [x] Inspected 15 Chrome states from 320 × 480 to 1480 × 960 and 13 rebuilt
  WebView states from 900 × 640 to 1480 × 960. Pretext fit, open disclosures
  and page overflow passed. The checkmark persisted through Response edits,
  renderer changes and hidden feedback. Editing a layout field cleared it.
- [x] Installed the locked Windows x64 NSIS build matching product commit
  `a3492f0` and source tree `59f9090`. Setup exited 0 and its SHA-256 begins
  `3C14768F3F399BA2`. Installed `0.4.0-alpha.1` matched the executable apart
  from the three-byte NSIS marker. After initial automation retries, the
  installed flow passed with two synthetic MP4s selected through the native
  workspace picker. It retained the checkmark, enabled saving after later
  confirmations and cleared the checkmark for a direct layout edit. All 13
  installed WebView states passed visual and geometry checks at 900 × 640,
  1280 × 800 and 1480 × 960.
- [x] Bundled FFmpeg and ffprobe probed an MP4 and converted a WebM with a
  clean PATH. Normal launch is responsive with all six ledgers and remains
  open. The product commit is local on `codex/grid-zero-axes`.

Evidence is under `.for-ai-local/layout-confirmation-independent/`.

## Recipe file placement in Review & Export — 2026-12-15

- [x] Placed Recipe file, Edit recipe, the Experiment Runner note, and the
  final JSON confirmation message below Presentation target and its help.
  The order assertion fails on the previous markup and passes on both targets.
- [x] All 1,142 Node tests, SurveyJS checks, and both frontend builds passed.
  Inspected 10 Chrome screenshots from 320 × 480 to 1480 × 960 and three
  screenshots each from the rebuilt and installed WebViews at 900 × 640,
  1280 × 800, and 1480 × 960. Order, keyboard focus, Pretext fit, and overflow
  checks passed, including browser reflow at 2× scale and with text spacing.
- [x] Installed the locked Windows x64 NSIS build from `0a41a46`. Setup exited
  0, and the installer SHA-256 begins `FBE0AE35638D487D`. Installed
  `0.4.0-alpha.1` matched the verified executable apart from the three-byte
  NSIS marker. Bundled tools passed the clean-PATH MP4 probe and WebM
  conversion. Normal launch is responsive and remains open to Review & Export
  with Recipe file below Presentation target.

Receipts are under `.for-ai-local/review-recipe-order/`. The product commit is
local on `codex/grid-zero-axes`.

## Review & Export spacing — 2026-12-15

- [x] Added 1 rem before Presentation target and Recipe file. Both gaps measured
  15 CSS pixels in the installed app at normal size. Chrome passed ten rendered
  pages. The rebuilt and installed WebViews each passed four sizes from
  760 × 520 to 1480 × 960 for fit, pagination and reading order. At 640 × 480,
  both Windows builds show the full recipe copy, with 42 pixels of document
  overflow at the footer. The previous installed version had the same overflow.
- [x] Both frontend builds passed. The two-worker Node run passed 1,141 of
  1,142 tests. The remaining Runner timing assertion passed in isolation.
  The three CLI timing failures from the initial parallel run passed on retry.
- [x] Installed the locked Windows x64 NSIS build from `0fdab2a`. Setup exited
  0, and the installer SHA-256 begins `204E367AE4D90273`. Installed `0.4.0-alpha.1`
  matched the build apart from the three-byte NSIS marker. Bundled tools passed
  the clean-PATH probe and conversion checks. The normal app is responsive and
  remains open to Review & Export.

Receipts are under `.for-ai-local/review-recipe-spacing/`. The spacing commit is
local on `codex/grid-zero-axes`.

## Visual Feedback mapping switches — 2026-12-16

- [x] Traced the seven Advanced settings disclosures to the Ledger preview and
  to the versioned P5 recipe consumed by Runner. Saved the [implementation
  plan](../docs/superpowers/plans/2026-12-16-visual-feedback-mapping-toggles.md).
- [x] Revised the plan to show an editable fixed value within the full allowed
  range for each disabled numeric mapping. Min, Max, Driven by, and Reverse
  are greyed out and disabled while that mapping is off. Color uses the
  existing idle color.
- [x] Implemented the approved controls and P5 v4 save/restore path. Chrome
  toggled all seven mappings, edited the six fixed values, tabbed past the
  disabled fields, and restored the saved contribution. Rendered checks
  covered 320 × 480, 900 × 640, and 1280 × 800.
- [x] All 71 focused Ledger tests passed. The earlier full Ledger run passed 1,140 of
  1,143 tests. Its three CLI deadline cases passed on isolated retry.
  Runner's synthetic nonrecording traversal passed 48 checks, including
  painted fixed saturation with the saved corners palette.
- [x] Built the locked Windows x64 release and NSIS installer using the
  existing local zlib packaging option. The installer returned 0 and its
  SHA-256 starts `c0feb74be3f1`. Installed Ledger `0.4.0-alpha.1` matched
  the release executable apart from the three-byte NSIS marker. The
  installed executable SHA-256 starts `9a19667d2008`.
- [x] Verified the rebuilt and installed WebView2 at 900 × 640 and 1280 ×
  800, including the seven switches, six fixed fields, disabled keyboard
  stops, and restored P5 contribution. Bundled FFmpeg and ffprobe passed the
  clean-PATH media checks. A normal launch remained open and responding in
  **Visual Feedback → Advanced settings**.

The local changes are based on Ledger `d51fa85` on `codex/grid-zero-axes`
and Runner `53de41e` on `codex/mp4-chrome-qualification`. Evidence is under
`.for-ai-local/feedback-mapping-toggles/`.

## Affect Grid and Base color — 2026-12-16

- [x] Selecting or reopening Affect Grid disables Advanced settings and
  returns an open Advanced panel to Appearance. Flubber restores access.
  Base color keeps the saved `idle` key. No recipe contract changed.
- [x] All 1,145 Node tests, SurveyJS checks and both frontend builds passed.
  The new restore test failed before the fix. After correcting the fixture
  to reset an enabled grid color, all 94 Chrome recipe checks passed. Three
  saves matched byte for byte. Ten P5 cases across versions 1–4 preserved
  all values and disabled the tab only for Affect Grid.
- [x] Inspected 18 Chrome states from 320 × 480 to 1480 × 960 and eight each
  in the rebuilt and installed WebViews from 900 × 640 to 1480 × 960.
  Pointer and keyboard access, focus recovery, disabled state, Pretext fit,
  open disclosures, pagination and overflow passed.
- [x] Installed the locked Windows x64 build matching product commit
  `8dba066`. The unsigned NSIS installer exited 0 (SHA-256 prefix
  `8D13C09EBF47`). Installed `0.4.0-alpha.1` matched the executable apart
  from the three-byte bundle marker. Bundled media tools passed the clean
  PATH probe and conversion checks. The normal launch responded with
  Visual Feedback → Appearance → Colors open.

Local on `codex/grid-zero-axes`, with no push or merge. Direct local
verification receipts are in `.for-ai-local/feedback-grid-tab/`. The nine
pre-existing diagnostic files were excluded from the UI check's Git listing,
verified unchanged and absent from both builds. Unrelated local edits remain.

## Flubber color at neutral — 2026-12-16

- [x] Removed the radius < 0.005 Base color override. The palette and
  saturation now apply through (0, 0). Color off retains the existing
  Base color behavior. No saved values, defaults or formats changed.
- [x] The new tests failed before the fix. All 1,147 Ledger tests,
  SurveyJS checks and both frontend builds passed. Inspected eight preview
  states per target in Chrome, the rebuilt WebView and installed Ledger.
  Axes returned to RGB (183, 183, 183) after an arrow step. The test
  corners gave (128, 64, 64), (128, 96, 96) at fixed 0.25 saturation
  and (191, 191, 255) with Color off. Pretext, accordion and overflow
  checks passed at 320 × 480 through 1480 × 960 in Chrome and 900 × 640
  through 1480 × 960 in both WebViews. Nine unrelated diagnostic files
  were excluded from the evidence listing and verified unchanged.
- [x] Built and installed Ledger `53436a2` on `codex/grid-zero-axes`.
  The unsigned x64 NSIS installer (`5B9BCA44A1C4`) exited 0. Installed
  `0.4.0-alpha.1` (`B3DC89FCB031`) matched the build except for the NSIS
  marker. Bundled tools passed the clean PATH probe and conversion checks.
  Rechecked the normal launch with the corrected UI Automation process ID
  type. Ledger and its preview responded with the 2D affect map open.
- [x] Reopened a synthetic master with verified MP4s and questionnaire assets,
  SHA-256 `5f0e08893ff0a34670ab44ab92983e1ca640bb339237dd3db070f8a403bcd1bd`.
  Both readers and the native plan probe agreed on all six selections
  after a SurveyJS timeout during compilation and a byte-identical retry.
  Altered and missing questionnaire assets and unsupported requirements
  were rejected. Runner `c534d02` (278 tests) and VLC+ `7cf5bcd` (277 tests)
  built their frontends and painted (128, 64, 64) during interval 3 and
  video 5 for P001, both/en, variant-3. Chrome used synthetic host replies
  with real HTML video and a hidden LibVLC decoder respectively.
- [ ] Full two-runner qualification remains open. Next verify installed
  playback, input and recorded outputs in both desktop runners. Neither
  runner was installed and no participant session was started.

Local checks and screenshots are in `.for-ai-local/flubber-origin/`.
Direct local execution took about 20 minutes including the build and
verification. No worker, push or merge. Unrelated local edits remain.

## New study mapping defaults — 2026-12-16

- [x] New studies start with Map Color to input and Map Saturation to
  input unchecked. The other five mappings stay checked. At this step
  Base color supplied fixed Saturation. Verified P5 v1–3 reopen with
  both mappings on and v4 restores all four combinations.
- [x] The new regression failed before the change. All 52 focused tests,
  SurveyJS checks and both frontend builds passed. A runtime timing test
  failed during compilation, then passed in isolation and in the full
  rerun of 1,148 tests with zero skips.
- [x] Inspected Advanced settings, the fixed field, expanded Saturation
  and five preview states in Chrome (320 × 480 through 1480 × 960) and
  both built and installed WebViews (900 × 640 through 1480 × 960).
  Checked keyboard focus, accessible names and states, Pretext fitting,
  accordion sizing and overflow. Flubber kept RGB (156, 163, 175) during
  movement and returned to mapped (183, 183, 183) at zero with both on.
  Nine pre-existing diagnostic files excluded from the evidence listing
  were unchanged and absent from both frontend builds.
- [x] Installed Ledger `9a630f7` on `codex/grid-zero-axes`. The unsigned
  x64 NSIS installer (`FA4C2F77A96D`) exited 0. Installed `0.4.0-alpha.1`
  (`B48A966359D9`) matched the build except for the NSIS marker. Clean
  PATH probe and VP8 to H.264 conversion passed. Normal launch confirmed
  both switches off. Ledger and Visual Feedback Preview remained open.
- [x] Reopened a synthetic study with verified assets and fresh P5 defaults,
  SHA-256 `78c15b822a602fbb494776437d907b0f68573df85a03d5fc6b9f0371b8d32bf2`.
  After a SurveyJS timeout during the build, both readers and the native
  plan probe agreed on all six selections on a byte-identical retry.
  Missing and altered questionnaire assets and unknown requirements failed
  validation. Runner `562b086` with HTML video and VLC+ `89f608d` with a
  hidden LibVLC decoder kept the Base color during interval 3 and video 5
  for P001, both/en, variant-3 in Chrome with synthetic host replies.
- [ ] Full two-runner verification remains partial. Installed desktop
  playback, physical input and recorded output remain unverified in both
  runners. No participant session or recording was started.

Direct local execution took about 12 minutes including retries. Receipts
are in `.for-ai-local/mapping-defaults/`. No worker, push or merge.

## Fixed Saturation default — 2026-12-16

- [x] This build set fixed Saturation to 1 independently of Base color in
  the editor and P5 authoring commands. Compared fresh P5 snapshots across
  builds. Only this number changed. Color and Saturation mappings stay
  off. Saved values 0 and 0.37 survived reopen. The recipe format is unchanged.
- [x] Regression failed before the fix. All 60 focused and 1,149 full
  suite tests passed, along with SurveyJS and both frontend builds.
  Inspected Advanced settings, expanded Saturation, keyboard focus,
  accessible states and five preview states in Chrome (320 × 480 through
  1480 × 960) and both WebViews (900 × 640 through 1480 × 960). Pretext,
  accordion and overflow checks passed. The fixed field returned to 1
  after toggling. The nine excluded diagnostics were unchanged and
  absent from both frontend builds.
- [x] Installed `03fef81` on `codex/grid-zero-axes`. Rechecked the WebView
  after packaging restored the bundle marker. Unsigned x64 NSIS setup
  (`5D0C2B829E7D`) exited 0. Ledger `0.4.0-alpha.1` (`DE47769F79B3`)
  matched the build except for that marker. Bundled tools passed the
  clean PATH probe and conversion checks. The normal launch showed
  both switches off and Fixed value 1. Ledger and preview stayed open.
- [x] Reopened a synthetic study with verified assets and SHA-256
  `66ba3a25ebc134b5064213f0eb509384e59027f4a4e49ec65e89ab4cd680be03`.
  Both readers and the native plan probe agreed on all six selections.
  Altered or missing questionnaire assets and unknown requirements failed
  validation. Runner `562b086` with HTML video and VLC+ `89f608d` with
  hidden LibVLC playback both used saturation 1 and RGB (0, 64, 175)
  during interval 3 and video 5 for P001, both/en, variant-3 in Chrome.
- [ ] Two-runner checks used synthetic host replies. Installed playback,
  physical input and recordings still need verification on both runners.
  No participant session or recording was started.

Direct local execution took about 10 minutes. Receipts are in
`.for-ai-local/saturation-one/`. No worker, push or merge.

## Fixed Saturation follows Base color — 2026-12-16

- [x] Superseded the constant default. The editor and P5 commands derive
  fixed Saturation from HSV on valid Base color changes, including while
  mapping is on. Reopening, incomplete hex input and case-only edits keep
  manual values. Both switches still start off. No recipe format change.
- [x] Two regressions failed before the fix. All 61 focused and 1,150 full
  suite tests passed, as did SurveyJS and both frontend builds. Inspected
  Appearance, Advanced settings and nine preview states in Chrome (320 ×
  480 through 1480 × 960) and both WebViews (900 × 640 through 1480 × 960).
  Verified hex #804040 → 0.5, wheel #00ff00 → 1, gray → 0 and Reset →
  19/175. Keyboard focus, accessible states, Pretext, accordion and overflow
  checks passed. Nine excluded diagnostics remained unchanged outside builds.
- [x] Installed `0da694e` on `codex/grid-zero-axes`. The unsigned x64 NSIS
  installer (`FD8BD1F151AA`) exited 0. Ledger `0.4.0-alpha.1` (`1470794C1912`)
  matched the build except for the NSIS marker. Clean PATH media probe
  and conversion passed. Normal launch confirmed both switches off and
  fixed Saturation 0.108571… for #9ca3af. Ledger and preview stayed open.
- [x] Reopened a synthetic study with verified assets and SHA-256
  `14406aa292edb8eb7c7ddd67ac208f0b79591772f930abfab7126c9de231f091`.
  Both readers and the native plan probe agreed on all six selections.
  Missing and altered questionnaire assets and unknown requirements failed
  validation. Runner `562b086` with HTML video and VLC+ `89f608d` with
  hidden LibVLC playback both showed #804040 during interval 3 and video 5
  for P001, both/en, variant-3 in Chrome with synthetic host replies.
- [ ] Installed playback, physical input and recordings still need verification
  in both runners. No participant session or recording was started.

Direct local execution took about 9 minutes. Receipts are in
`.for-ai-local/saturation-base/`. No worker, push or merge.
