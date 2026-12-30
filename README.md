# Experiment Planner Ledger

A local-first experiment authoring application for researchers studying continuous
affect during video presentation. This repository uses the **Ledger interface**.

The sibling [experiment-planner-classic](https://github.com/GeorgeFejer91/experiment-planner-classic) has the same authoring goals and recipe
contracts with a different interface. This is a source split from
[Affect Research](https://github.com/GeorgeFejer91/affect-tracker-research), not a new
experiment format. See [extraction provenance](docs/extraction.json).

## What it does

- Select a workspace and catalogue researcher-supplied videos.
- Author languages, questionnaires, demographics and questionnaire assets.
- Define variants, video order and named interstimulus intervals.
- Configure screen geometry, feedback placement, Flubber appearance and input.
- Validate, save and reopen one experiment for Experiment Runner and VLC+.
- Use the same authoring owners through the [Planner CLI](docs/planner-cli.md).

Ledger uses ordered planning sheets and separate Flubber preview/settings windows.
The UI is a design tool; previews do not record research measurements.

## Mouse ratings

In the input sheet, choose **Mouse**. New mouse bindings start in **Relative
(locked)** mode. Travel is the distance from one end of either scale to the
other, expressed as a percentage of screen height. The default is 60% and
the range is 10–200%. Lower values make the rating move faster. Changing
the size of the feedback display leaves the sensitivity unchanged.

Click the test grid to try it. Press Escape to release the mouse. Choose
**Absolute (grid)** for direct cursor positioning. Older pointer recipes
keep that behavior. Both desktop players need a build that supports the new
mouse setting to run relative studies.

## Video library on Windows

Use **Set Project Folder** to choose a project. A fresh Windows setup uses
`Downloads\Affect Research\Experiment Planner\workspace`. Ledger creates
`Input/Library`, `Input/Videos/Originals`, `Input/Videos/Converted` and
`Output`. Older workspaces keep their existing layout.

Import videos or place files directly in Originals and rescan in the desktop
app. Original filenames stay unchanged. Playback copies have names such as
`Beach_emotional-reactivity_001.mp4`. Save a study to produce a single
`Input/Library/emotional-reactivity_2026-12-17_r001.json` with the experiment,
questionnaires and references to its media. Each save advances the revision.
Both desktop runners use that same JSON and write to
`Output/emotional-reactivity`. Move the whole project together.

### Desktop video imports

Windows setup provides FFmpeg and FFprobe. Managed installs can set `AFFECT_RESEARCH_FFMPEG` and
`AFFECT_RESEARCH_FFPROBE` to the executable paths.

Use **Add video files** or **Add video folder**. The importer copies
compatible H.264 MP4/M4V files byte for byte. It prepares other supported
inputs as H.264 MP4 playback copies, with AAC for audio where present.
New projects keep the original and a numbered playback copy as described above.
In legacy workspaces the importer checks the batch before publishing and
appends `_converted.mp4` to the original filename for converted files.
Source files stay in their selected locations. Preview the imported copy
before saving a recipe. The saved recipe binds the bytes both runners will play.

The desktop picker includes common source families such as MOV, WebM, MKV,
AVI, MPEG program and transport streams, WMV, FLV, Ogg video, 3GP, MXF, DV,
RealMedia and NUT. Compatibility depends on FFmpeg decoding the selected
video and WebView2 verifying the prepared copy.

## Develop

Node >=22.12, pnpm and Git are required. Native builds additionally require the
pinned Rust toolchain, Windows C++ build tools and WebView2.

```powershell
pnpm install --frozen-lockfile
pnpm serve
# Open http://127.0.0.1:8000/ in desktop Chrome or Edge.
pnpm test
pnpm surveyjs:check
pnpm desktop:build
pnpm build:pages
pnpm planner:cli:build
```

`desktop:build` builds the WebView frontend. `build:pages` creates an
offline-capable static artifact in `dist-pages/`.

On Windows x64, run `pnpm desktop:installer` to build the NSIS installer. Use
`pnpm desktop:installer -NoSign` for an unsigned local test build. The build
checks the SHA-256 of the pinned [FFmpeg 9.1 Essentials archive](https://github.com/GyanD/codexffmpeg/releases/tag/9.1).
Setup includes the offline WebView2 runtime installer. The FFmpeg tools sit
beside Ledger, with the upstream GPLv3
licence and build notes in `video-tools/`. The tools work without a separate
installation or PATH setup. Managed deployments can set
`AFFECT_RESEARCH_FFMPEG` and `AFFECT_RESEARCH_FFPROBE` to explicit executable
paths. Source-only builds also support tools on PATH.

## Boundaries and compatibility

Keep the exported JSON and its asset folders together. Open that same JSON
in [Experiment Runner](https://github.com/GeorgeFejer91/experiment-runner)
with **Load new experiment** or in [VLC+](https://github.com/GeorgeFejer91/vlc-plus)
with **Flubber → Open Ledger experiment…**. Choose the participant, language
and variant within the saved study. Both Windows runners handle execution,
timestamps, acquisition, LSL/XDF and recording. Install them separately.
Some coupled native library modules remain to preserve the existing Planner
build; their presence does not expand this project's scope.

Historical recipes retain their versioned semantics. Desktop and browser are
delivery surfaces with different native capabilities. Neither interface is
independently qualified as a research release by this repository split.

Bundled video bytes are intentionally omitted. Supply your own media through
the workspace workflow; preserved catalogue entries are metadata, not proof that
their media is installed. Researcher-local instruments and participant results
must never be committed. Questionnaire attribution and third-party licences are
preserved under [research provenance](docs/research-provenance.md) and `docs/licenses/`.

## Working on this project

Start at [AGENTS.md](AGENTS.md) and [for-ai/README.md](for-ai/README.md).
The [project contract](for-ai/PROJECT.md) owns scope and current task state;
[verification](for-ai/VERIFICATION.md) records evidence and remaining gates.
Changes to shared authoring or recipe semantics must be assessed against the
[sibling repository](https://github.com/GeorgeFejer91/experiment-planner-classic) and independently tested there.
