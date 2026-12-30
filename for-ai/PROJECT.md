# Project contract

## Main integration on 2026-12-30

- [x] Combined the Ledger snapshot `5118370fff44` on `codex/grid-zero-axes`
  with GitHub main `9bdc9de9e650`. Desktop import keeps project originals
  and numbered playback copies. Legacy imports still validate the batch
  before publishing. The existing installer and test tag remain unchanged.
- [x] SurveyJS, both frontend builds, 1,170 Node tests, 41 native workspace
  checks and both media tests passed. Checked 49 legacy sources, rejection
  of a truncated clip, project conversion, rescan and preview. The unchanged
  demo resolved to the same six plans in both readers. Logs and publication
  checks are in `.for-ai-local/installer-check-20261230/main/`.
- [ ] Clean-laptop verification remains separate from source integration.

## Windows test kit on 2026-12-30

- [x] Local checks on `codex/grid-zero-axes` at `1b5e78e55a35` with existing
  edits matched the December 21 setup SHA-256 `376324384a38…89173df3`.
  The unsigned x64 installer matched the installed app, media tools, notices
  and helper and contained offline WebView2. All 16 rebuilt frontend files
  matched. SurveyJS checks and 1,170 Node tests passed.
- [x] Extracted the local kit and verified its checksums, empty Output,
  three separate test videos and unchanged 75% mouse demo. Both readers
  resolved the same six plans. See `.for-ai-local/installer-check-20261230/`.
  No product edits, commit, push or publication.
- [x] Published annotated tag [Francesca_test](https://github.com/GeorgeFejer91/experiment-planner-ledger/tree/Francesca_test) for source snapshot
  `5118370fff44` paired with Runner `344ac388bf4a`. The tag records both
  installer and archive checksums. Verified the remote tag object and commit.
  [Planner checks passed](https://github.com/GeorgeFejer91/experiment-planner-ledger/actions/runs/52769925925).
  The original tag push left both branches unchanged.
  See `.for-ai-local/installer-check-20261230/francesca/github.txt`.
- [ ] Check installation and demo playback on a clean Windows x64 laptop.

## Mouse control selection on 2026-12-21

On `codex/grid-zero-axes` at `1b5e78e55a35` with pre-existing edits, a
Chromium selection trace showed the input preview restored Relative before
the change event could commit Absolute. The same refresh discarded typed
Travel values. Sync the fields when rendering the binding. Ledger's browser
regression now exercises input followed by change. It failed before the
fix, then passed all 101 browser checks. All 1,170 Node tests passed.
A separate trusted keyboard check selected Absolute and verified it on
reopen. Returning to Relative restored the typed 75% travel within the edit.

The Absolute selection produced master 6 library SHA-256
`839e84051ae7dddb1f3ff3fcac5dbfbaf2ebebf4ffd2de38ecef3ae64c597088`.
Both players agreed on all six plans for this file and the 75% file below.
In isolated local validation, Experiment Runner (`562b08623f9f`, HTML video)
and VLC+ (`89f608d6e2da`, libVLC) with local changes both completed the
six-step German variant-2 and recorded absolute ratings ranging from
−0.933 to +0.933. They reported 21 and 19 missed slots respectively.
Synthetic input verifies control behavior only. See `.for-ai-local/relative/`
for mode-red, mode-green, mode-abs, mode-rel, absrunner2 and vlcabs2.

The locked rebuild produced an unsigned Windows x64 installer with SHA-256
`376324384a38272fcdfa278d8707d674531b413b87040d9f4b0bf59789173df3`.
It exited 0, preserved the Start menu shortcut and installed executable
`38deba3c6b19514c0f21a75669c2f7da351376cf604a0b225257a570e20154fd`.
The binary matched except for the expected three-byte NSIS marker. Pretext,
accordion and overflow checks passed for Absolute in the browser at 320×480,
568×360, 900×640 and 1480×960. The installed WebView passed the same
geometry checks at 1280×860 and 125% display scaling. A guarded Windows
click on the visible Absolute option committed the new binding. Typing
75, switching back and reopening the absolute contribution passed in the
isolated session. Ledger then launched normally and responded (PID 13564).
See selector-installed-laptop.log and launch-receipt.json in the same folder.

## Mouse sensitivity on 2026-12-21

Local `codex/grid-zero-axes` at `1b5e78e55a35` with existing changes.
New Mouse movement starts in Relative (locked) with 60% travel. The optional
`pointerGrid.mouseMotion` version 1 takes integer `fullScalePercent` from
10 to 200. Absolute omits it and retains old recipes. Trackpad uses contact.
The browser locks on click, the Windows test acquires input while focused,
and Escape releases it. Checked 1,170 Node tests, 30 native input tests and
39 browser views including 320 px, 568×360, enlarged text and German copy.
Installed the unsigned x64 Windows build locally, checked Start menu and
binary identity and opened Ledger normally. Installer SHA-256
`d90aa6b04da3c2a97004ee0f99a82fc72d10bfab9e12520fa25d2a5e644c3028`.
Installed executable SHA-256
`9f1ef0cdab385a2597334a32a62a2c94b10fd576d2f95cec6912ab8630920d3e`.
The installed WebView passed 23 interactions and 22 geometry checks from
900×640 to 1480×960, with absolute input, simulated contact/lift, and a
separate focused relative motion and release check on Windows and Chrome.
The 568×360 browser layout hides decorative device icons and keeps text.
The checked layouts fit their panels. See the adjacent ignored logs,
screenshots, install receipt and launch receipt in `.for-ai-local/relative/`.

The same Ledger master 6 with 75% travel and library SHA-256
`0bf460850383df2e88d23aa5c930cd14f1a04befab9c14f7a4adf765bbf83810`
reopened and resolved identically in both players for all six language and
variant combinations. Both Windows debug players completed German variant-2
twice. Synthetic motion covered all directions, both extremes and center.
The runs with Escape and Resume produced the same 15 successive positions
as uninterrupted playback. Missed slots were reported in these local
validation runs. No research timing or physical device qualification.
Evidence is in Ledger's ignored `.for-ai-local/relative/` (runner2, runner3,
vlc1 and vlc3).

## Input Controls on 2026-12-21

- [x] On `codex/grid-zero-axes` at `1b5e78e55a35` with existing local edits,
  kept Keyboard, Mouse, Trackpad and Gamepad. Verified Numpad 8/2/4/6
  capture under Custom bindings and reopening an existing keypad preset.
  Mouse starts with Movement and holds its last in-grid position without a
  click. Buttons and wheel remains available. Trackpad uses absolute
  Synaptics contact in the focused Windows test grid and clears on lift.
  Both use the existing pointer grid recipe. The player selects the device
  per session. No recipe migration, commit or publication.
- [x] Frozen dependencies, SurveyJS checks, browser and desktop builds,
  all 1,167 Node tests and 31 focused native input and gamepad tests passed.
  Synthetic sensor packets covered contact at zero, saturation, ignored
  cursor motion, lift and focus loss. No physical finger trial.
- [x] Reopened a synthetic Master 6 study with Library file SHA-256
  `839e84051ae7dddb1f3ff3fcac5dbfbaf2ebebf4ffd2de38ecef3ae64c597088`.
  Runner (`562b08623f9f`) and VLC+ (`89f608d6e2da`) with local edits
  agreed on all three variants in English and German, rejected invalid
  selections, missing assets, changed integrity and unknown requirements,
  and retained legacy v4 reads. Eight native pointer tests passed per player.
- [x] Inspected the browser controls and test grid in 39 states, including
  320×480 through 1480×960, short landscape, breakpoint neighbors, enlarged
  text, spacing overrides, German stress text and expanded disclosures.
  Pretext fit, accordion bounds, visible controls and overflow passed.
  Local logs, screenshots and measurements are in `.for-ai-local/controls/`.
- [x] Built the locked Windows release with `pnpm desktop:installer --NoSign`.
  Following a DNS failure during WebView2 retrieval, retried the bundle step
  with the same installer config via `pnpm exec tauri bundle`. The x64 NSIS
  installer SHA-256 was
  `8455ea9956342297cc28e037b39a869dfbf03db26a9cbf242d2e3664aaf0bf5f`.
  In-place installation of 0.4.0-alpha.1 exited 0. The Start menu target
  `%LOCALAPPDATA%/Experiment Planner Ledger/affect-research.exe` matched
  the release byte for byte, SHA-256
  `aeb327ddef1c0a9207762aaed13a1585b342cbbd766601bd2c474bbe5e406a63`.
  Installed SynContact matched the build, returned sensor calibration and
  exited on pipe closure. With a clean PATH the installed media tools
  probed H.264 and converted VP8 to H.264.
- [x] Inspected 22 states each in the release WebView and the installed
  app at 900 and 1480 wide by 640 and 960 high, plus 1280×800 and the
  installed 1280×860 live test. All 83 browser and desktop views passed
  the Pretext, accordion and overflow checks. Verified the evidence with
  a separate Git index to preserve the existing staging.
  At native 125% scaling, Windows mouse movement alone passed all four
  directions. Trackpad ignored the same cursor motion. The contact reader
  started on focus and stopped on blur. Simulated contact showed
  −1.000 / +0.625 and lift hid the dot and cleared both values.
- [x] Isolated copies of the installed Runner and the VLC+ experiment debug
  build completed the same six-step validation study for synthetic P001,
  variant-2 in German. Both produced plan SHA-256
  `5c8a0a5376d094c5f21d3e83f8e2e93ecaad82aca68c1a4134461567b302c2e7`.
  The four mouse positions and held values matched. Checked both TSV
  exports against recorded samples including missing values. Repeated
  after compilation at 137 Hz. Runner emitted 1,492 samples and VLC+
  emitted 2,912. Each missed 28 slots during presentation wait and
  questionnaires, zero during playback. These are functional checks only.
- [x] Left the normally launched installed Planner open and responsive.
  Windows UI Automation confirmed its visible Experiment Planner window,
  document and setup controls in process 18008. See `launch-receipt.json`.

## Language at experiment start on 2026-12-21

- [x] Traced the language choice to the two players. Ledger on
  `codex/grid-zero-axes` at `1b5e78e55a35` needs no product or format
  change. Preserved the existing edits and staging. No commit or publication.
- [x] Ledger saved and reopened a German-only Master 6 study with a nested
  `both/german` path to `de`. The Library file's SHA-256 was
  `d6978fd00905b7cee18e8ae9d5715699f9aaebb6805c737da0aaacfc0e53854c`.
  Runner and VLC+ agreed on all three variants. Invalid paths, unsupported
  requirements, changed integrity and missing questionnaire assets failed.
  See [Runner verification](../../experiment-runner/for-ai/PROJECT.md)
  and [VLC+ verification](../../vlc-plus/for-ai/PROJECT.md).
- [x] The updated Windows Runner installation and VLC+ experiment debug
  build completed the same six-step synthetic validation study for P001,
  variant-2. Both used German without asking for confirmation. Both recorded
  `de` and the same plan identity. No installed Ledger change was needed.

## WebView gamepad calibration on 2026-12-18

Local `codex/grid-zero-axes` at `1b5e78e55a35` with pre-existing edits.
The original staged changes remain intact. No commit or publication.

- [x] Reproduced the timeout on the previous Windows installation with a
  WebView gamepad and empty native polls. The live dot moved before
  calibration. On starting it, focus switched to XInput alone and the dot
  stayed at zero. Windows reported a HID game controller and no XInput
  slots. The earlier synthetic native test had skipped this case.
- [x] Follow the first full push through the measurement. Prefer the
  native sample if it arrives during the first two polls. Retain the
  WebView feed when it alone sees the stick. Reject a disconnect without
  switching sources or granting a native test receipt. No recipe, default,
  execution or recording change. The same synthetic calibrated contribution
  matched the earlier checks byte for byte.
- [x] 1,164 Node tests, SurveyJS checks and browser and desktop builds
  passed. The updated release and installed WebView completed the simulated
  right stick test with a 6% recommendation. Applying it reached (+1,+1).
  Separately exercised native-only status in the release WebView.
- [x] Inspected the Live input test in Chrome at 320×480, 540×520, 688×630,
  900×640, 900×960, 1480×640, 1480×960 and 1280×800. Checked timeout and
  retry at 320×480 and 900×640. Release and installed Windows checks covered
  both sticks, start, cancel, recommendation, apply and corner reach at
  1480×960 and restoration at 900×640. Pretext, accordion and overflow
  checks passed for 31 captures. See `.for-ai-local/hid/review.json`.
- [x] Built and installed Ledger 0.4.0-alpha.1 on Windows.
  The unsigned x64 NSIS installer exited 0. Installer SHA-256
  `4a5241eab55e6d6a65411addb4464538dd7090990bc413318e8a8891dfc03e78`.
  Windows registration and the Start menu target matched
  `%LOCALAPPDATA%\Experiment Planner Ledger\affect-research.exe`. Its SHA-256 was
  `4b61ee16148ae59760942c34cc150a61652f894fe27ae3f3ecb8941a502fada7`.
  Release and installed binaries differed only by the expected NSIS marker.
  The installed tools probed H.264 and converted VP8 to H.264 with a clean
  PATH. Normal launch opened a responsive Planner window (PID 20684).
  Detailed receipts remain under `.for-ai-local/hid/`.
- [ ] A six-minute isolated test of the installed app was opened for the
  physical left stick. No gamepad was visible through the Gamepad API,
  the Windows device query no longer listed the controller and calibration
  never started. Verify with a connected controller when available. Windows
  recording still requires native XInput support.

## Gamepad stick calibration on 2026-12-18

Local checkout `codex/grid-zero-axes` at `1b5e78e55a35` with pre-existing
edits. Corresponding local Runner `562b08623f9f` and VLC+ `89f608d6e2da`
include compatible readers. The original staging was preserved.

- [x] New left and right stick presets use square mapping and a 0% radial
  deadzone until set. The Live input test accepts manual input or a guided
  recommendation. Apply saves it for the selected stick. Windows uses stick
  axes before the Gilrs filters. Legacy recipes retain their old response.
- [x] 1,161 JavaScript checks, SurveyJS checks, browser and desktop builds
  and 28 native input and gamepad tests passed. The native tests used an
  isolated executable with the Windows common-controls manifest.
- [x] Inspected the Live input test in Chrome at 320×480, 540×520, 688×630,
  900×640, 900×960, 1480×640, 1480×960 and legacy 1280×800. Simulated 5%
  resting drift suggested 6%. Full diagonal input reached (+1, +1).
  Changing sticks preserved the manual and calibrated settings separately.
- [x] Both release WebView and installed Ledger used the built assets.
  Verified manual entry, square toggle, start, cancel, recommendation and
  apply at 1480×960, then restoration at 900×640 and 1480×960. Initial
  background tests were refused by native focus checks. Restoring the
  Planner window allowed the test to run. Synthetic status samples kept the
  prior 4% until Apply. The measured Pretext, accordion and overflow checks
  passed across all 22 captures. See `.for-ai-local/stick/review.json`.
- [x] Built and installed Ledger 0.4.0-alpha.1 in place on Windows.
  The unsigned x64 NSIS installer exited 0. Installer SHA-256
  `d711292af9c77fb10fff055c9781d6c4df6c7cfbc1126cf5e58204d80ca9d6d6`.
  Windows registration and the Start menu target matched
  `%LOCALAPPDATA%\Experiment Planner Ledger\affect-research.exe`. Its SHA-256 was
  `b736c87706705d5aa7bf8cc70a114efcd5d07abe983f11371b0a16541a301782`.
  The only change from release was the expected three-byte NSIS marker.
  The normal launch opened a responsive Experiment Planner window
  (PID 22292).
  With a clean PATH, installed ffprobe identified the H.264 MP4 and bundled
  FFmpeg converted VP8 to H.264 at unchanged dimensions. Receipts and
  screenshots remain in the ignored `.for-ai-local/stick/` folder.
- [x] The same synthetic Master 6 Library file (SHA-256
  `d068210485d13b1b8e2269a941a02f9375102df790d602de9d5d2dc2e580e3fe`)
  retained the right stick, 6% threshold and square mapping. Both JavaScript
  readers agreed for three variants in English and German. Both native workers
  recorded positive corner, neutral and negative corner in input events and
  137 Hz samples during a simulated playing phase. Only synthetic data was used.
- [x] A JavaScript sweep of 360 angles, 101 positions, six thresholds,
  both sticks and both boundaries passed 872,640 cases in each project.
- [ ] Physical controller drift, device-specific filtering and real input
  timing remain unverified. No gamepad was detected for these checks.


## Project folders for Ledger studies

Use **Set Project Folder** in Ledger, Experiment Runner and VLC+ experiment mode.
The selected root owns exactly two user-facing folders. Keep this layout from
the first recording. Apply BIDS conventions to paths and names only. Full BIDS
dataset validation is a separate task.

```text
Input/
  Videos/
    Originals/Beach.mov
    Converted/Beach_emotional-reactivity_001.mp4
  Library/emotional-reactivity_2026-12-15_r003.json
Output/
  emotional-reactivity/
    sub-01/beh/sub-01_task-emotionalreactivity_run-01_beh.tsv
    sourcedata/sub-01/sub-01_task-emotionalreactivity_run-01.xdf
```

- Ledger initializes both roots and the three input folders. Keep video folders
  flat. Preserve original bytes and basename, reject conflicts, and use stable
  suffixes from 001 for prepared MP4s. Preserve copy-first import. Existing
  recipe-relative media identifiers resolve within Converted for this layout.
- Use the study ID as the lowercase project slug, mapping underscores to
  hyphens. Ledger saves one self-contained experiment JSON per revision,
  including questionnaire definitions and library bindings. Videos stay external.
  Use UTC YYYY-MM-DD and r001 upwards across dates. Never overwrite revisions.
  Preserve the validated canonical inner recipe identity and asset hashes.
- Both desktop runners consume the identical file and media. Use one Output
  project across revisions. Use the same alphanumeric task label throughout,
  removing slug separators. P001 maps to sub-01. Increment run-01 per participant
  across revisions, preserving partial attempts. No revision or run subdirectories.
  Write the behavioral TSV by default. Only create sourcedata for requested XDF.
  Pair the files by participant, task and run. Keep source and timing semantics.
- Preserve full internal evidence, recovery and recording receipts separately
  under Output/.runner. Treat the entire output as private participant data.
  Never publish it. Historical projects keep their old readers, paths and
  settings. Do not silently relocate files. Browser delivery retains its own
  capability limits. Standalone VLC+ and its unrelated recordings remain separate.

### Project folder checks on 2026-12-17

Local working trees used Ledger `1b5e78e55a35`, Runner `562b08623f9f` and
VLC+ `89f608d6e2da`. VLC+ applies `ledger/project-layout.patch` after the
existing patches against Runner `9fb964a93436`.

The first synthetic Ledger Master 6 revision had SHA-256
`46a210b58d7425026d4678b7b6478e0f62d1c426442dd9acf253f0a40ae8e926`.
Its canonical recipe SHA-256 was
`50a500aa1b13b2ac26974953d9db25f32ce4a6f18e76a4a6abce641396329da4`.
It used 137 Hz full-attempt sampling and three video entries with two distinct
hashes. The same bytes reopened in Ledger and both readers. Both native plan probes
matched both JavaScript readers in English and German across all three
variants. Checks rejected missing assets, altered integrity and unknown
requirements.

- The initial Ledger build passed 1,153 JavaScript tests, SurveyJS checks, both frontend builds
  and Rust formatting. Chrome verified exact Master 5 and 6 re-saves,
  restoration of full-attempt sampling at 137 Hz, a TSV-only new default,
  collision rejection, playable MP4 import and the project controls between
  320 and 1920 pixels. Browser imports require compatible MP4 files. Desktop
  Ledger handles transcoding and rescans of manually added originals.
  All ten filtered native tests passed on an isolated rerun, including the
  packaged FFmpeg and ffprobe test with a direct MP4 and an AVI conversion.
  The original wrapper had encountered Windows file locks while restoring
  unrelated test executables after the selected tests passed.
- In isolated Windows WebView sessions both native debug builds opened the
  same single-file study and displayed `Output/study-one`. P001, variant-3,
  both/en reached the fifth step, played the prepared MP4 and advanced to
  the repeated occurrence at step six. Runner used HTML video (executable
  SHA-256 prefix `bfe85f17b6f1`) and VLC+ used LibVLC (`1e552a3f9f22`).
  This was validation playback. Native storage tests cover recording
  separately. Physical input, timing, a full participant session, external
  LSL devices and full BIDS validation remain outside this check.
- Two separate native WebView sessions shared a second synthetic project
  with LSL enabled (Library JSON SHA-256
  `4f6cd85ac5b21ab8a43e2b6bac7e57b511a9175ee2127cb12cafa5e61708aa59`).
  Runner armed its own streams for P001 and stopped before the experiment.
  VLC+ suggested P002. Selecting P001 and variant-3 again allocated
  `sub-01_task-studyone_run-02.xdf` in the same `sourcedata/sub-01`.
  Run 01 retained its SHA-256. Both zero-sample recordings were marked
  failed as expected, with private receipts and no spurious behavioral TSV.
  Logs are in Runner's ignored `.for-ai-local/project-layout/handoff-*.log`.
- **Ledger installed and verified on Windows.** The combined unsigned x64
  NSIS installer for 0.4.0-alpha.1 exited 0. Its SHA-256 was
  `b6de32fad109b39ffd7260033a3e7aea2a25bc5b532b7b6922848424f4996a45`.
  The installed executable SHA-256 was
  `83c5e7217558e353fa59b2fa3f55bb69d67c7be85a56f8895541bcabe7d63dd7`.
  Only the expected three-byte Tauri marker (UNK to NSS) differs from
  release `d00f043b81e9`. The uninstaller registration, Start menu target,
  bundled FFmpeg and ffprobe hashes, clean PATH media checks, visible window
  and enabled workspace control were verified. The regular app remained open.
- In an isolated session of that installed executable, the native **Set
  Project Folder** picker created only Input and Output. A rescan preserved
  the two originals and produced a matching MP4 copy and an AVI transcode
  with 001 and 002 suffixes. The installed **Load JSON** dialog selected the
  correct project, and **Save unchanged copy** added only r002 in Input/Library.
  Reopening r002 and confirming verified all three clips and enabled the next
  step. The existing reversible annotation IDs still encode underscores as %5F.
- Ledger's combined build passed 1,154 Node checks. Its installation receipts
  are in the ignored `.for-ai-local/sequence/` directory, with independent
  verification in `.for-ai-local/project-layout/installed-identity.json`.
  The original installer `c097766133dd` was superseded. No user project was
  migrated.
- The original synthetic study above carried a historical controlled-renderer
  metadata receipt. Both players could play it. Ledger could reopen and copy
  it, but correctly declined to confirm a different metadata source when
  rescanning. The generated FFmpeg fixture in VLC+ `ledger/correspondence.mjs`
  now uses desktop Ledger's square-pixel, identity-orientation snapshot for
  those generated clips. Production validation and saved studies are unchanged.
- The installed Ledger revision r002 and its original have identical SHA-256
  `87f302f786144e314f8da9bb9c57e75c9930d94529498c613058bc006da7e529`.
  The canonical recipe SHA-256 is
  `c02f080d84fb6cac5b27fc3b626b018ef38b2cb222fc43ad28d50dc4f4765ca7`.
  Both native debug players opened r002 for P001, variant-3, both/en, played
  step five and advanced to step six. See Runner's ignored
  `.for-ai-local/project-layout/` for the installed picker and revision
  checks, playback and native output logs.
- Both players passed 12 native checks each, including a TSV header and row,
  XDF pairing, repeat runs across revisions, modified-file checks and junction
  rejection. For the new fixture, both native plans matched both JavaScript
  readers for all three variants in English and German. Checks used synthetic
  data. External LSL hardware and participant timing were outside these tests.

## New study sampling frequency — 2026-12-17

- [x] Set the new Ledger study default to 20 Hz. The numeric field, its
  readout and preview use the same setting. Preserved the 1–240 Hz range,
  explicit rates in saved recipes and the historical portable v1 import
  fallback. Regression checks cover 1, 20, 130 and 240 Hz. Legacy test
  studies with 130 Hz records now declare their rate independently.
- [x] Verified the locked install, 1,155 Node tests, SurveyJS checks,
  browser and desktop frontend builds. The browser displayed 20 Hz on
  a fresh study, retained 130 Hz on restoration, and showed the new field
  without overflow at 320, 900, 1100 and 1480 CSS pixels. No changes to
  layout or copy. Local receipts are under `.for-ai-local/default20/`.
- [x] Working trees used Ledger `1b5e78e55a35`, Runner `562b08623f9f`
  and VLC+ `89f608d6e2da`. Saved and reopened a synthetic P001, variant-1
  English full-attempt study with the new default. Its bundle SHA-256 was
  `65fa07df82e1e35740000cfd8c593300dd40bdedc8d69ce19eafb258e1edaa4a`.
  Both JS and native readers agreed on the policy and five steps. Both
  players completed three muted clips with two intervals and pointer input.
  At 20 Hz the installed Runner bytes recorded 495 samples with zero
  missed slots. The VLC+ debug build recorded 639 with one missed slot
  during compilation. Native samples, public tables and gap records agreed.
  The first input check stopped before acquisition and passed on retry.
  See Runner's ignored `.for-ai-local/timing-1217/`. Local validation only.
  Classic was absent locally and unchanged. No wire format changes.
- [x] Built the unsigned Windows x64 package `d65799484304` from the
  working tree on `codex/grid-zero-axes` after switching to the local
  Cargo cache. The installed 0.4.0-alpha.1 executable `9e65515efbfc`
  matched the build except for the expected NSIS marker. Verified the
  shortcut, bundled probe and video conversion. After allowing the initial
  workspace scan to finish, the release WebView and installed app both
  showed 20 Hz on a new study and restored 130 Hz at 1480 × 960 with
  no field overflow. Launched the normal installed app and verified a
  responding window. Local changes only. No commit or publication.

## Purpose and product boundary

Experiment Planner Ledger helps researchers author local video-affect studies. Its sibling is
[experiment-planner-classic](https://github.com/GeorgeFejer91/experiment-planner-classic). Both target the same authoring capabilities and
versioned recipe semantics; their default interfaces differ.

The Planner owns workspaces/media catalogues, questionnaires/languages,
variants and named intervals, screen layout, feedback/input configuration,
validation, save and editable reopen. Preview is an authoring simulation.
Participant allocation, execution, sampling, actual timestamps, LSL/XDF and
recording belong to [Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner)
and [VLC+](https://github.com/GeorgeFejer91/vlc-plus). This repository ships
neither runner. Check shared changes with the sibling Planner and apply the
[two-runner gate](VERIFICATION.md#two-runner-gate) every time.

## Two-runner verification · 2026-12-16

- [x] [Ledger source checks](https://github.com/GeorgeFejer91/experiment-planner-ledger/actions/runs/49823743228)
  at `3593834418579f7bff69b6d36317877074cdb30c` passed. Both native feature
  configurations compiled. The hidden Planner CLI passed the ten-command
  policy test, English/German SurveyJS storage and the shutdown checks,
  including the restored 16 MiB frame limit. Media checks use the bundled
  FFmpeg helper.
- [x] Reopened synthetic master6 exports with authored feedback v4 and
  full-attempt sampling. The independent JS readers and native plan check
  agreed for all three variants in English and German for each renderer.
  Each exported JSON and the seven referenced files were shared unchanged
  by both installed test paths.

[Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824177165)
at `5035314` and [VLC+](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49828334106)
at `d58144c` executed the same exports from Ledger `3593834`.
For each renderer, both installed builds used the same recipe digest,
plan identity and 11 ordered steps. Independent receivers observed LSL state
and markers. Native, CSV, TSV and XDF sample counts agreed within each
session. Timing and sample counts vary by host. The
[Runner](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49824177321)
and [VLC+](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49827203247)
refusal checks covered an unknown requirement and missing or altered media.
An unknown policy key currently produces a generic manifest error.

These [synthetic studies](https://github.com/GeorgeFejer91/experiment-runner/tree/61c59cbd2d151eea81bda7e1705319bb94c5e5b9/qa)
used the same asset tree, language path `both → en`, first participant
and `variant-3`. Both runners showed the mapped Flubber fill
at neutral input, RGB (115, 192, 123) within two levels per channel.
Recheck every new or changed setting in both runners.

| Feedback | Ledger JSON SHA-256 |
| --- | --- |
| Grid | `c7c351c600097a937fddacf2e121455c15a45cfc53e89a4e0319f807a03becca` |
| Flubber | `b2a335816694fbe95b1310f7a5b18eed16b7b6dfeddecef25876d7510d68d5b5` |
| Responsive Face | `680c085e922ff8bfb02c8096003464d319cac30d128984bfc92910a4878b7c3c` |

A [fourth export](https://github.com/GeorgeFejer91/experiment-runner/blob/71405af280611638444d4a651ca8bc2e84b41420/qa/flubber.json)
with SHA-256 `a884aa98b2da39aea25d41af9ce54d0779b12e4e05f17bb238472f21c473e30b`
disabled both color and saturation mapping. Fresh installs from the public
downloads verified the fixed values in all 3,190 [Runner samples](https://github.com/GeorgeFejer91/experiment-runner/actions/runs/49831127189)
and 3,467 [VLC+ samples](https://github.com/GeorgeFejer91/vlc-plus/actions/runs/49831157543).
Both displayed RGB (0, 64, 175) within two levels per channel with saturation
1. The checks compared each installer and installed binary with the release
receipts and confirmed the same 11 steps and plan identity in both sessions.

The 1024×768 screen checks found the same video origin in both runners.
Grid and Responsive Face matched in size. With the larger Flubber viewport,
the visible landscape region was 291×164 in Runner and 291×163 in VLC+.
Portrait measured 291×517 and 290×517 respectively. The one-pixel difference
is consistent with rounding the fitted short sides of 163.6875 and 290.8125.
Pixel-exact equivalence remains unverified.

The checks used generated videos and injected input on disposable Windows
hosts. Physical input, display onset and sustained research timing remain
unqualified. XR and resumption of incomplete master attempts are unsupported.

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

## Desktop video imports — 2026-12-01

- [x] Prepare H.264 playback copies during explicit desktop import. Keep
  original media in place and use the exact curated bytes in future recipes.
- [x] Match the Classic native import implementation byte for byte. All 1,132
  Ledger Node tests and both frontend builds passed.
- [x] On Windows, imported and reimported all 30 sources. A batch containing
  a malformed MP4 published no files. The 30 final outputs match the exact
  bytes played in the [Runner format matrix](https://github.com/GeorgeFejer91/experiment-runner/blob/main/docs/video-format-compatibility.md).
  All 30 ordinary native workspace tests passed.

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
- [x] Later installed tests verified mapped neutral feedback, playback, input
  and recorded outputs in both desktop runners on synthetic studies.
  See the two-runner verification section above.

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

## Physical input device picker — 2026-12-17

- [x] Replaced the Input tab dropdown with five SVG device buttons. Keyboard
  and gamepad controls have separate choices and highlighted keys or sticks.
  All nine preset IDs, the custom binding path and recipe formats are unchanged.
- [x] The picker regression failed on the old dropdown. All 93 focused and
  1,150 full tests passed, plus SurveyJS and the browser build. Chrome passed
  28 rendered checks from 320 × 480 and 568 × 360 through 1480 × 960, including
  200% root text, spacing overrides, a German label, both disclosures, Pretext,
  even row gaps, keyboard activation, custom restore and all nine bindings.
  Live input accepted Up, then only W for up after switching to WASD.
  Capturing Q produced a custom binding. Selecting Keyboard restored arrows.
- [x] Saved and reopened a synthetic right-stick study with verified assets,
  SHA-256 `1546398e672fccc778ed6168c3c632e0677c540ef84f27743c19830e1be3a2cd`.
  Both readers and the native plan probe agreed on all six selections.
  Unknown requirements and missing or modified questionnaire assets failed.
  Runner `562b086` and VLC+ `89f608d` both read axes 2 and 3, mapped synthetic
  input to (0.35, 0.65), and played video 5 for P001, both/en, variant-3 in
  Chrome with synthetic host replies. Restored the normal player timeout after
  the shortened test timer expired. HTML video and hidden LibVLC both advanced.
- [x] Built the desktop frontend and unsigned x64 NSIS installer
  (`08EA3DFF5A13`, zlib) from staged tree `ec44c74`. The release WebView
  (`87466C10AA0C`) passed all 13 rendered states at 900 × 640 through
  1480 × 960. Inspected 41 browser and WebView states in total.
- [ ] BLOCKED on installation. The existing Ledger session showed a non-default
  right stick and an unsaved design. Silent setup terminates that process.
  Preserve the open draft until the user closes Ledger or clears it for
  discard. Then run the installation, binary comparison, clean PATH media
  checks, installed UI verification and normal launch. Record the combined
  visual evidence and commit the staged change only after these checks.
- [ ] Physical input and recorded output remain unqualified in both installed
  runners. No participant session or recording was started.

Local evidence is in `.for-ai-local/input-devices/` on `codex/grid-zero-axes`
from `1b5e78e`. Pre-existing diagnostics, attachment and skill edits are outside
the change. Direct local execution took about 30 minutes including the rebuild
for enlarged text. No worker, commit, push or merge.

## Sequential Ledger navigation — 2026-12-17

- [x] Moved confirmation and final save into the persistent footer. Earlier
  tabs stay editable. Stale confirmations lock later tabs without clearing
  drafts. Unchanged recipe copies remain available on the first sheet.
- [x] After the initial regression failures, all 63 focused and 1,154 full
  Node tests passed. SurveyJS, both frontend builds and 97 browser checks
  passed. The synthetic save, unchanged copy and rebound export shared
  SHA-256 `fd544d9af9ba32cb62b979b2454defcc874bd30fe02b6821dd16106640f65f40`.
- [x] Inspected 17 Chrome states from 320 × 480 and 568 × 360 to 1480 × 960
  including 200% text, a German label with spacing overrides, keyboard
  traversal and invalid-field focus. Verified nine states each in the release
  and installed WebViews at 900 × 640 through 1480 × 960. The first native
  startup scan replaced the synthetic catalogue and relocked the later tabs.
  Retested after the scan settled. All 35 visual checks passed.
- [x] The user authorized closing the unsaved draft. This resolves the prior
  installation blocker with a combined build including the device picker and
  existing project-folder changes. Installed unsigned x64 NSIS `b6de32fad109`
  with exit 0. Installed `0.4.0-alpha.1` binary `83c5e7217558` matched the
  release except for the NSIS marker. Bundled media probe and conversion
  passed with a clean PATH. Relaunched normally and left Ledger responding.

Direct local checks and a scoped patch are in `.for-ai-local/sequence/`.
Built working source tree `d24db3a` with a separate verification index at
`1b5e78e` on `codex/grid-zero-axes`. Existing staged and unstaged work overlaps
these paths. Keep those changes separate at commit time. No commit, push,
merge, participant run or change to recipe semantics from this navigation work.
