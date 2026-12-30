> Extracted reference from Affect Research. Dated task allocations, Git history
> and receipts refer to the source monorepo. Current scope and authorization are
> governed by [this project contract](../for-ai/PROJECT.md); Runner execution is
> outside this repository. Preserved requirements are not fresh qualification.

# UI layout: container-first typography and SVG geometry

Standing guidance for **all Planner and Runner UI work**: controls, headings,
labels, status/error text, tooltips, dialogs, tables, previews and questionnaires.
Read alongside [AGENTS.md](../AGENTS.md). This is the single owner of these UI
rules; link here instead of copying them into more checklists.

## References and reuse

Use [Ponytail](https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md)
for implementation and review. Read the real skill when the runtime cannot load
it. Reuse existing helpers, CSS and platform features before adding machinery.

Canonical text-measurement reference: **Cheng Lou's
[Pretext](https://github.com/chenglou/pretext)**; package `@chenglou/pretext`.
Upstream inspected on 2026-09-19:
[README / API and caveats](https://github.com/chenglou/pretext/blob/main/README.md),
[layout.ts](https://github.com/chenglou/pretext/blob/main/src/layout.ts), and
[measurement.ts](https://github.com/chenglou/pretext/blob/main/src/measurement.ts).
Check the installed version's exports before implementation. Use the normal
package/lockfile workflow; no CDN, runtime GitHub fetch, copied layout engine,
skill manager or new UI framework.

Local reference: `D:\GitHub\SecretTunnel-v2`,
`For-AI/PROTOCOLS/v3-ui-modules.md` (Fitting), `app/src/main.ts`
(`fitText`, `fitElementToBox`, `fitAllText`), and `app/src/styles.css` (sheet marks).
Reuse the **principle**, not a runtime dependency on another checkout. Its
inspected string helper truncates rather than resizes fonts, includes a
constant-width account-label special case, and uses `Array.from` where its
comment says graphemes. Those are not the target contract here: prefer measured
font fitting, derive room from the real slot, and use genuine grapheme boundaries
when truncation is explicitly permitted.

## Design rule

**CSS allocates the box; text and icons adapt inside it.** Moving, resizing or
reparenting a component must not require new hand-tuned font sizes or offsets.
Layout may deliberately reflow at narrow widths, but a long label must not
silently enlarge its control or push a sibling off-screen.

Every text component inherits one shared fitting policy. Constrained display
text uses Pretext-driven font fitting by default, including static/localized
labels that can become constrained later. An already-fitting label is a no-op.
Ordinary flowing prose can use CSS wrapping within its allocated content panel;
do not measure every node or turn every paragraph into a fixed-height tile.

Keep semantic HTML text. Fitting changes presentation, not questionnaire wording,
option order, saved values, experiment layout settings or research semantics.
Do not wrap or replace SurveyJS DOM indiscriminately: use its supported styling
hooks and preserve labels, focus, events and validation. Narrow/mobile-size UI
checks do not authorize a new mobile acquisition/runtime capability.

## Adapt Pretext into one shared font fitter

Pretext measures and lays out text; it does **not** automatically select a font
size or implement CSS boxes. Its core separation is useful here: prepare text
for a font/configuration, then evaluate available space using cached metrics.

Use one helper shared by Planner and Runner, attached through existing component
rendering or a small marker such as `data-fit-text`. The marker is a local
convention, not an upstream Pretext API. Do not create per-button fitters.

1. Read the label's **allocated content box**, not its intrinsic text width.
   Reserve icon/badge slots and gaps with grid/flex. Account for padding, borders
   and pseudo-elements exactly once. `ResizeObserver` content-box sizes already
   exclude padding/borders; `clientWidth` does not exclude padding. Never feed
   transformed screen coordinates or device pixels into CSS-pixel measurements.
2. Keep the full current string separately from presentation. Read computed
   family, weight, style, resolved font size, line-height, letter-spacing,
   whitespace and language. Resolve `rem`/`em` to CSS pixels for Pretext. Measure
   the actual displayed case when CSS transforms text. Use shared, rem-based
   **minimum and preferred/maximum typography tokens**, not per-label numbers.
3. Test the preferred size first. Otherwise use a bounded search in the allowed
   font-size range, selecting the largest candidate that fits width **and**
   height and the component's permitted line count. Recompute line-height and
   any em-based spacing for each candidate. A width ratio is only an initial
   estimate, not proof of fit; round downward only as needed and remeasure the
   chosen candidate. Return an explicit `no-fit` result at the floor.
4. Use `prepareWithSegments` + `measureNaturalWidth` for a single-line label;
   handle authored hard breaks explicitly. For wrapping, `measureLineStats`
   gives line count and maximum line width; `layout` gives block height with
   the supplied line-height. Use `layoutWithLines` only when actual line strings
   are needed. Keep the DOM's wrapping policy consistent with the measurement.
5. Cache preparations only for identical full text, font **including size**,
   spacing, whitespace and locale/font state. A width-only change can reuse a
   preparation; a font-size change cannot. Bound caches to live/recent content.
   Preserve an independent CSS preferred size so text grows back when space
   returns instead of treating its previously shrunken size as the new ceiling.
6. Apply the final size once. Check actual rendered bounds after layout, with
   a small documented rounding tolerance and a bounded correction/no-fit path.
   Pretext is not proof against all fonts, glyph overhangs or CSS combinations.
   Do not repeatedly alternate DOM reads and style writes for every candidate.

Conceptual flow (not an upstream API):

```text
content box + full text + computed typography + shared size limits
    -> reuse/prepare metrics for each necessary font candidate
    -> test width, height and allowed lines
    -> choose largest readable fitting size
    -> write one CSS custom property
    -> bounded rendered verification or explicit no-fit handling
```

## Refitting lifecycle and measurement limits

Observe the **owning label slot**, not only the browser window. Refit after text
or language changes, panel reveal, reparenting, container resize, theme/font
changes and root text-scale changes. A hidden/zero-size element waits for a real
layout; never shrink it to zero. Route updates through the shared helper; use a
scoped `MutationObserver` only where existing render hooks cannot signal changes.

Batch dirty elements in one `requestAnimationFrame`; read first, write second.
Ignore unchanged results and the fitter's own writes. Avoid resize-observer
feedback loops, polling, one observer per character, or measuring on every
animation/affect-sample tick. Disconnect observers and listeners on teardown.

Wait for required fonts (`document.fonts.ready` / the relevant font load) and
invalidate prepared handles and measurement caches after late font replacement.
An unchanged font-family string can now identify different glyph metrics.
Reprepare after locale changes. Use supported font/CSS settings and test actual
fallback fonts, emoji, accents and translated content. Upstream caveats cover
variable-font features, generic fonts, browser minimum font sizes and bidi;
do not assume arbitrary rich text matches a plain-font measurement. Preparation
can include cached DOM calibration; the cheap layout path avoids repeated DOM
measurement. No universal pixel-perfect claim.

## CSS and SVG: preserve local geometry

Use `box-sizing: border-box`, logical sizes, grid/flex gaps, `min-inline-size: 0`
and `minmax(0, 1fr)` for shrinkable text tracks. Give bounded regions a real
allocated height when height fitting is required; do not infer it from text.
Container queries may reorganize layout; `clamp()` / container units may set
preferred typography, but neither measures whether a particular string fits.
Avoid viewport-specific font-size patches, magic `left/top` corrections,
negative margins and `transform: scale()` to squeeze text.

For icon buttons, center a dedicated icon slot using `display: grid` and
`place-items: center`. Prefer SVG with a correctly bounded `viewBox` and
`preserveAspectRatio="xMidYMid meet"`; size it to its slot, constrained by both
width and height. Example for an **already dimensioned icon slot**:

```css
.ui-icon-slot { display: grid; place-items: center; min-inline-size: 0; }
.ui-icon-slot > svg {
  display: block;
  inline-size: 100%;
  block-size: 100%;
  max-inline-size: 100%;
  max-block-size: 100%;
}
```

The parent establishes the slot through shared CSS tokens, ratios or container
units. Use two-axis containment/container units only on an intentionally sized
container, not one that must derive its size from children. Keep SVG strokes,
shapes and internal offsets in its own coordinate system; retain aspect ratio
and enough viewBox space for stroke/filter bounds. Center the artwork within
that viewBox rather than nudging each button. Use `currentColor` where appropriate;
choose proportional strokes or `vector-effect="non-scaling-stroke"` deliberately.

Decorative SVG is `aria-hidden="true"` and `focusable="false"`; the real button
keeps its accessible name, keyboard operation, focus ring and usable hit area.
An icon-plus-label control has separate slots so fitting cannot replace icons.
Prefer live HTML labels rather than outlining text into paths. When SVG text is
necessary, place it in viewBox coordinates with `text-anchor="middle"` and a
tested baseline; Pretext measures text, it does not center the surrounding SVG.

### Planner Ledger asset roles

`assets/affect-flubber-symbol.svg` is a restrained in-interface companion mark:
use it only in a few high-signal Ledger locations such as the setup introduction
or a genuine empty/help state. It is not an app icon, row decoration, repeated
tab glyph or substitute for the live affect display. Keep it decorative unless
it conveys information that has an explicit accessible label.

`assets/affect-planner-ledger-icon.svg` is the canonical Experiment Planner
identity source. Use it for the Planner HTML icon, launcher tile and generated
Planner PNG/ICO derivatives. Keep Runner and suite-wide branding separate.
Preserve its aspect ratio and regenerate native
rasters from the SVG source rather than editing derivative pixels.

After importing that SVG, run `pnpm desktop:ledger-icons`. The pinned Tauri
renderer writes 32, 64, 128, 180, 192 and 512 pixel PNGs beneath
`assets/app-icons/planner-ledger/`, plus the native Ledger 128px PNG and ICO in
`native/icons-ledger/`. The command fails before changing outputs when the SVG
source is absent; it never rewrites the Runner or suite-wide icon sets.

## Readability is a boundary, not another overflow hack

Do not keep shrinking below the shared readability floor or counteract browser
zoom. Respect user text scaling and spacing. At the floor, use the component's
planned multiline/reflow presentation or an accessible bounded details region;
no ad hoc enlargement of a fixed control. For long research content, preserve
full readable text through wrapping, paging or intentional panel scrolling.
Never truncate questions, response choices, consent text or essential errors.

Only expendable secondary labels may use measured ellipsis after readable
fitting fails. Keep full text accessible by keyboard/touch as well as its
accessible name; a hover-only `title` is insufficient. Use `Intl.Segmenter` with
grapheme granularity, not UTF-16 slicing or `Array.from`. CSS clipping/ellipsis
is a fallback guard, not successful fitting or permission to hide information.
No finite box can contain unlimited text at a fixed readable minimum.

## Bounded Ledger sheets: resize by repacking, not shrinking content

The Ledger's open sheet has no outer scrollbar. Its header, content viewport,
and page controls form one height-bounded grid. When the window changes width
or height, repack complete semantic boxes into as many internal sheet pages as
needed; when room returns, merge them again. Preserve DOM order and keep each
box's own grid/flex geometry. Paginate complete boxes first; only an indivisible
box that cannot fit alone may receive one measured two-axis fit scale.

Mark only structural groups that may be safely flattened for packing. The
Ledger never introduces an outer or nested scrollbar: tables, editors, lists
and text areas expand to their intrinsic geometry before fitting. If an item
cannot fit alone, compute one scale from its measured width and height, apply
it to that complete box, and remove/recompute it whenever room returns. A
visible scrollbar or clipped essential content is always a Ledger defect.

Repacking uses one resize observer and one animation-frame batch for the active
sheet. Hidden pages are removed from interaction and accessibility traversal,
the current page is clamped after repacking, and a focused item stays on its
page. Previous/next controls expose “Page X of Y”, preserve their allocated row
when only one page exists, and remain usable by keyboard. Pretext fitting still
applies only to fixed text slots such as the sheet title and summary; ordinary
research text stays at the readability floor and moves between pages instead.

## Sequential Ledger navigation

The six side tabs follow the order in `SETUP_SECTIONS`. Start in Workspace &
Libraries. Enable each tab only when all preceding layers have current
confirmations. Use the same rule for clicks, keyboard navigation and links.
Disabled tabs are gray with a lock. Confirmed tabs have a checkmark.

Keep Back, the step count and the primary action in the sheet footer outside
the paginated content. Previous and Next move between pages within one layer.
**Confirm & Continue** validates the whole layer and opens the next one.
Errors leave the layer open. Revisiting a confirmed layer shows **Continue**.
Editing a confirmed layer locks later tabs until earlier confirmations are
current again. Preserve drafts and the existing dependency checks.

Review & Export owns languages, questionnaires, optional WebXR and the final
save. A reopened recipe can still be copied unchanged from Workspace &
Libraries before media access is granted. Navigation never alters recipe data.

## Visual Feedback Settings and Preview

The Input Controls sheet follows Screen & Layout. Its Input tab holds device
selection, custom bindings, and the live test. The four illustrated device
buttons are Keyboard, Mouse, Trackpad, and Gamepad. Keyboard offers Arrow keys,
WASD, and IJKL. Use Custom bindings to assign keypad keys. Older keypad
presets reopen under Keyboard with their saved keys intact. A custom binding
shows its own status with no device pressed. Gamepad offers D-pad, Left stick,
and Right stick. Switching devices selects the first control in the group.
Selecting an active device keeps its current control.

Mouse defaults to Movement. Move inside the test grid without clicking.
Stopping holds the last position. Buttons and wheel remains available.
Trackpad tests physical finger contact on a supported Windows Synaptics pad.
The centered square spans the pad's height. The side margins hold valence
at either limit while arousal continues to follow vertical movement.
Lifting the finger clears the rating. Dashes indicate no rating, including
before the first movement or contact. The browser cannot test pad contact.

Movement and Trackpad share the existing `pointerGrid` binding. The physical
device selection applies to the live test. Reopening a pointer recipe starts
with Mouse. Select the physical device again in the player's session settings.

The Response tab holds movement,
grid, and hold settings. Confirm & Continue accepts the current input and response
settings and opens Visual Feedback, which has Appearance and Advanced settings
tabs. Selecting or reopening Affect Grid keeps Appearance active and disables
Advanced settings. Switching back to Flubber re-enables it. Appearance
includes Flubber settings, Affect Grid settings, and Colors. The Flubber
Base color control retains the saved `idle` key.
Flubber settings groups the outline and halo controls. Under Advanced
settings, the Color disclosure contains the 2D affect map and directional
color editors. It sits immediately before Saturation, the last disclosure
in Flubber–Affect Mapping. At short window heights, the expanded Color
controls can continue on the next sheet page.
Editing either Input Controls tab requires confirming that
layer again before a new final JSON can be saved. Once confirmed, Screen &
Layout keeps its checkmark through edits in Input Controls and Visual Feedback.
The fit preview and final recipe validation still use the current feedback
bounds. Keep both tab rows and the
preview actions available across pages, measure bounded labels with the shared
Pretext fitter, and page complete groups when space is tight. Preserve the full
labels and help text.
The selected tab, current page, and disclosure state are transient.

The separate Visual Feedback Preview displays the current draft. Valid settings
edits and the affect map update it immediately. Confirm & Continue accepts the
feedback contribution and advances the Ledger to Review & Export. The saved
feedback contribution contains both layers' settings.

## Verification on every affected UI path

For UI edits that require visual verification, exercise the affected path in
the running browser or Tauri WebView for each shipped target. Capture and inspect current
screenshots after fonts and layout settle. Include the most constrained state
and representative normal and expanded states. Check the actual DOM geometry
alongside the images:

- For bounded text, confirm the shared Pretext fitter measures the loaded font
  against the available inner box. Check rendered width, height, line count,
  and access to the full required text at the readable minimum.
- For stretch accordions, check minimum, normal and expanded sizes, including
  narrow/tall and wide/short cases and both sides of any affected breakpoint.
  Open the affected groups and their densest state. Verify header and footer
  anchors, stable group order, adjacent label and input pairs, and that surplus
  space goes between groups. Check that the bounded panel has no scrollbars.
- For overflow, compare `scrollWidth` with `clientWidth` and `scrollHeight`
  with `clientHeight` on the affected panel, shell and document as applicable.
  Check text and control bounds for clipping and overlap, including where CSS
  hides overflow. Preserve the existing policy for intentionally scrolling areas.

Check short/long English and German labels, paths/unbroken IDs, accents/emoji;
resize width **and height**, move the same component into another container,
hide/reveal it, change its string, and load a font late. Verify shrink **and
regrowth**, centering, reserved icon space and absence of observer loops.
Exercise narrow/mobile-sized views, 200% text/zoom and reflow toward 320 CSS px;
preserve keyboard focus, reading order, full required content and hit targets.
Use [W3C Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
and [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) as checks,
not a reason to cancel zoom by shrinking text again.

When implementing, add one focused behavioral regression check to the existing
test tools and wire the shared helper into the affected surfaces. Use screenshots
as evidence of visual inspection and geometry assertions for regression checks.
Follow the [For-AI completion and evidence rules](../for-ai/VERIFICATION.md#visual-verification-after-ui-edits).
