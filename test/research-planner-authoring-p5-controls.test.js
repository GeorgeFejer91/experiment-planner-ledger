import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createFeedbackMappingControls, createPlannerAuthoringP5Controls } from "../experiment-planner/web/src/research/planner-authoring-p5-controls.js";
import { createPlannerAuthoringP5 } from "../experiment-planner/web/src/research/planner-authoring-p5.js";
import { createInputBindingPreset } from "../experiment-planner/web/src/research/contracts.js";

const fixture = () => JSON.parse(readFileSync(new URL("./fixtures/research-feedback-settings-v2.json", import.meta.url)));
const context = () => ({ isCurrent: () => true, contribution: null, issues: [] });
const set = (field, value) => ({ kind: "set", field: `P5.${field}`, value });

// Minimal control interface double: these tests prove owner projection semantics,
// not browser sanitization, rendered visibility, physical input or app wiring.
function editor() {
  const nodes = new Map(); let stopped = false, commits = 0, projections = 0;
  const node = selector => ({ id: selector, value: "", checked: false, isConnected: true, type: "number", parentElement: {},
    cloneNode() { return { ...this }; } });
  const root = { querySelector(selector) {
    if (!nodes.has(selector)) nodes.set(selector, node(selector));
    return nodes.get(selector);
  } };
  let model = { feedbackSettingsVersion: 2, inputBinding: fixture().input, feedbackPreviewMode: "flubber",
    responsePreviewMode: "continuous", previewAxisLabels: new Map(), previewCornerLabels: new Map(), restoredTransparency: null };
  let projected;
  const mappingControls = createFeedbackMappingControls(root);
  const hooks = createPlannerAuthoringP5Controls({ root, mappingControls, getModel: () => model, isCurrent: () => !stopped,
    commitModel(next) { commits++; model = next; }, onProjection(value) { projections++; projected = value; } });
  const install = value => { const stage = hooks.prepareCommit(value, { ...context(), contribution: value }); stage.commit(); stage.afterCommit(); };
  install(fixture()); commits = 0; projections = 0;
  return { hooks, mappingControls, adapter: createPlannerAuthoringP5(hooks), q: selector => root.querySelector(selector), nodes,
    install, stop: () => { stopped = true; }, get model() { return model; },
    get commits() { return commits; }, get projections() { return projections; }, get projected() { return projected; } };
}

test("P5 fixed controls read the complete detached saved state without publication", () => {
  const state = editor();
  assert.deepEqual(state.hooks.readDraft(), fixture());
  const detached = state.hooks.readDraft(); detached.input.directions.up.code = "KeyQ";
  detached.presentation.labels.axes.up = "Changed outside owner";
  assert.deepEqual(state.hooks.readDraft(), fixture());
  assert.equal(state.commits, 0); assert.equal(state.projections, 0);
});

test("P5 switches and fixed values round-trip without losing the previous mapping", async () => {
  const state = editor();
  const stage = await state.adapter.stage([set("mappingEnabled.projectionAmplitude", false),
    set("fixedMappingValues.projectionAmplitude", 0.7)], context());
  stage.commit();
  const saved = state.hooks.readDraft();
  assert.equal(saved.version, 4);
  assert.equal(saved.mappingEnabled.projectionAmplitude, false);
  assert.equal(saved.mappingEnabled.color, true);
  assert.equal(saved.mappingEnabled.saturation, true);
  assert.equal(saved.fixedMappingValues.projectionAmplitude, 0.7);
  assert.deepEqual(saved.mappings.projectionAmplitude, fixture().mappings.projectionAmplitude);
  const reopened = editor();
  reopened.install(saved);
  assert.deepEqual(reopened.hooks.readDraft(), saved);
  const enabled = await reopened.adapter.stage([set("mappingEnabled.projectionAmplitude", true)], context());
  enabled.commit();
  const again = reopened.hooks.readDraft();
  assert.equal(again.mappingEnabled.projectionAmplitude, true);
  assert.equal(again.fixedMappingValues.projectionAmplitude, 0.7);
  assert.deepEqual(again.mappings.projectionAmplitude, fixture().mappings.projectionAmplitude);
});

test("fixed Saturation follows valid Base color changes, including while mapping is on", () => {
  const state = editor();
  const base = state.q("#color-idle-hex");
  const enabled = state.q("#mapping-saturation-enabled");
  const fixed = state.q("#mapping-saturation-fixed");
  const sync = () => state.mappingControls.sync(state.model.feedbackSettingsVersion);
  enabled.checked = false;
  sync();
  assert.ok(Math.abs(Number(fixed.value) - 19 / 175) < 1e-12);
  fixed.value = "0.37";
  for (const value of ["#9CA3AF", "#80", "#9ca3af"]) {
    base.value = value;
    sync();
    assert.equal(fixed.value, "0.37");
  }
  base.value = "#804040";
  sync();
  assert.equal(fixed.value, "0.5");
  enabled.checked = true;
  base.value = "#000000";
  sync();
  assert.equal(state.mappingControls.read(4).fixedMappingValues.saturation, 0);
  enabled.checked = false;
  sync();
  assert.equal(fixed.value, "0");
});

test("Base color commands refresh fixed Saturation in edit order and preserve saved overrides", async () => {
  const state = editor();
  assert.ok(Math.abs(state.adapter.read().values["P5.fixedMappingValues.saturation"] - 19 / 175) < 1e-12);
  const stage = await state.adapter.stage([set("mappingEnabled.saturation", false)], context());
  stage.commit();
  const saved = state.hooks.readDraft();
  assert.ok(Math.abs(saved.fixedMappingValues.saturation - 19 / 175) < 1e-12);
  saved.fixedMappingValues.saturation = 0;
  const reopened = editor();
  reopened.install(saved);
  reopened.mappingControls.sync(4);
  assert.equal(reopened.hooks.readDraft().fixedMappingValues.saturation, 0);
  const apply = async (...edits) => (await reopened.adapter.stage(edits, context())).commit();
  await apply(set("visual.colors.idle", "#ff0000"));
  assert.equal(reopened.hooks.readDraft().fixedMappingValues.saturation, 1);
  await apply(set("visual.colors.idle", "#404080"), set("fixedMappingValues.saturation", 0.3));
  await apply(set("visual.colors.idle", "#404080"), set("visual.colors.halo", "#ffffff"));
  assert.equal(reopened.hooks.readDraft().fixedMappingValues.saturation, 0.3);
  await apply(set("fixedMappingValues.saturation", 1), set("visual.colors.idle", "#808080"));
  assert.equal(reopened.hooks.readDraft().fixedMappingValues.saturation, 0);
});

test("an incomplete active fixed field keeps its last valid preview through a typed edit", async () => {
  const state = editor();
  const stage = await state.adapter.stage([set("mappingEnabled.saturation", false),
    set("fixedMappingValues.saturation", 0.4)], context());
  stage.commit();
  state.q("#mapping-saturation-fixed").value = "";
  const unrelated = await state.adapter.stage([set("visual.hideFeedback", true)], context());
  unrelated.commit();
  assert.equal(state.hooks.readDraft().fixedMappingValues.saturation, "");
  const preview = state.mappingControls.read(4, { preview: true });
  assert.equal(preview.fixedMappingValues.saturation, 0.4);
});

test("turning off a mapping with incomplete input saves its last valid mapped settings", () => {
  const state = editor();
  state.q('[data-mapping="projection-amplitude"] [data-mapping-min]').value = "";
  assert.equal(state.adapter.read().values["P5.contribution"], null);
  state.q("#mapping-projection-amplitude-enabled").checked = false;
  state.q("#mapping-projection-amplitude-fixed").value = "0.7";
  const saved = state.adapter.read().values["P5.contribution"];
  assert.equal(saved.fixedMappingValues.projectionAmplitude, 0.7);
  assert.deepEqual(saved.mappings.projectionAmplitude, fixture().mappings.projectionAmplitude);
});

test("raw invalid fields and preset mismatch survive an unrelated typed edit", async () => {
  const state = editor();
  state.q("#preview-halo-size").value = "";
  state.q('[data-mapping="edge-smoothness"] [data-mapping-min]').value = "bad numeric text";
  state.q("#color-idle-hex").value = "bad color";
  state.q("#input-preset").value = "wasd";
  const before = state.hooks.readDraft();
  assert.equal(before.presentation.halo.widthPercent, "");
  assert.equal(before.mappings.edgeSmoothness.min, "bad numeric text");
  assert.equal(before.input.preset, "mismatched-ui-preset:wasd");
  const stage = await state.adapter.stage([set("visual.hideFeedback", true)], context());
  assert.deepEqual(state.hooks.readDraft(), before);
  stage.commit();
  assert.deepEqual(state.hooks.readDraft(), { ...before, visual: { ...before.visual, hideFeedback: true } });
  assert.equal(state.projections, 0);
  stage.afterCommit(); stage.afterCommit();
  assert.equal(state.projections, 1); assert.equal(state.projected.contribution, null);
  assert.ok(state.projected.issues.length >= 3);
});

test("precision, renderer models and inactive alternatives publish before observers", async () => {
  const state = editor();
  const stage = await state.adapter.stage([set("visual.transparency", 0.1234567890123456),
    set("presentation.renderer", "procedural-face"), set("presentation.labels.axes.up", "Quiet label"),
    set("presentation.halo.gradient", false), set("presentation.halo.steepness", 3.789),
    set("response.fullSpanDurationMs", 4321)], context());
  assert.deepEqual(state.hooks.readDraft(), fixture());
  stage.commit(); stage.commit();
  assert.equal(state.commits, 1); assert.equal(state.projections, 0);
  assert.equal(state.model.feedbackPreviewMode, "face");
  assert.equal(state.hooks.readDraft().visual.transparency, 0.1234567890123456);
  stage.afterCommit();
  assert.deepEqual(state.hooks.readDraft(), state.projected.contribution);
  state.q("#visual-transparency").value = "31";
  assert.equal(state.hooks.readDraft().visual.transparency, 0.31);
});

test("even/incomplete grids remain custom; valid square projection preserves odd count", async () => {
  const state = editor();
  let stage = await state.adapter.stage([set("response.grid.columns", 8), set("response.grid.rows", 8)], context());
  stage.commit(); stage.afterCommit();
  assert.equal(state.q('input[name="previewGridSizing"][value="custom"]').checked, true);
  assert.deepEqual(state.hooks.readDraft().response.grid, { columns: 8, rows: 8 });
  assert.equal(state.projected.contribution, null);
  stage = await state.adapter.stage([set("response.grid.columns", 9), set("response.grid.rows", 9)], context());
  stage.commit(); stage.afterCommit();
  assert.equal(state.q('input[name="previewGridSizing"][value="square"]').checked, true);
  assert.equal(state.q("#preview-tile-count").value, "4");
  assert.deepEqual(state.hooks.readDraft().response.grid, { columns: 9, rows: 9 });
  state.q("#preview-tile-count").value = "";
  assert.deepEqual(state.hooks.readDraft().response.grid, { columns: "", rows: "" });
});

test("analog transitions retain the editor's digital step, with exact existing normalization", async () => {
  const state = editor();
  state.install({ ...fixture(), input: createInputBindingPreset("arrowKeys", 0.345) });
  for (const preset of ["pointerGrid", "gamepadLeftStick", "wasd"]) {
    const stage = await state.adapter.stage([{ kind: "operation", owner: "P5", operation: "inputPreset", arguments: { preset } }], context());
    stage.commit(); stage.afterCommit();
    assert.equal(state.hooks.readDigitalStep(), 0.345);
    assert.equal(state.q("#input-step-size").value, "0.345");
    const expected = createInputBindingPreset(preset, 0.345);
    assert.deepEqual(state.hooks.readDraft().input, preset === "pointerGrid"
      ? { ...expected, mouseMotion: {version: 1, fullScalePercent: 60} } : expected);
  }
  for (const [raw, expected] of [["", 0.001], ["invalid", 0.1], ["9", 1], ["-1", 0.001]]) {
    state.q("#input-step-size").value = raw;
    assert.equal(state.hooks.readDigitalStep(), expected);
  }
});

test("legacy read is exact and explicit initialization installs complete current state", async () => {
  const state = editor(), { input, visual, mappings } = fixture();
  state.install({ input, visual, mappings });
  assert.deepEqual(state.hooks.readDraft(), { input, visual, mappings });
  const stage = await state.adapter.stage([{ kind: "operation", owner: "P5", operation: "initializeV2", arguments: {} }], context());
  stage.commit(); stage.afterCommit();
  assert.equal(state.hooks.readDraft().version, 2);
  assert.deepEqual(state.hooks.readDraft(), state.projected.contribution);
});

test("Grid color selects P5 v3 and reopening v2 restores the original white preview", async () => {
  const state = editor();
  assert.equal(state.q("#color-grid").value, "#ffffff");
  const stage = await state.adapter.stage([set("gridColor", "#6495ED")], context());
  stage.commit(); stage.afterCommit();
  assert.deepEqual(state.hooks.readDraft(), { ...fixture(), version: 3, gridColor: "#6495ed" });
  assert.equal(state.q("#color-grid-hex").value, "#6495ed");
  assert.equal(state.q("#color-grid").value, "#6495ed");
  state.install(fixture());
  assert.deepEqual(state.hooks.readDraft(), fixture());
  assert.equal(state.q("#color-grid").value, "#ffffff");
});

test("missing/replaced controls, lifetime and unrepresentable values fail before mutation", async () => {
  const state = editor(), before = state.hooks.readDraft();
  const stage = await state.adapter.stage([set("visual.hideFeedback", true)], context());
  state.nodes.set("#visual-hide-feedback", { ...state.q("#visual-hide-feedback") });
  assert.equal(stage.isCurrent(), false);
  assert.deepEqual(state.hooks.readDraft(), before);
  state.q("#grid-cursor-size").isConnected = false;
  assert.throws(() => state.hooks.prepareCommit(fixture(), context()), /unavailable/u);
  state.q("#grid-cursor-size").isConnected = true;
  state.q("#visual-transparency").cloneNode = () => ({ set value(_value) {}, get value() { return "sanitized"; } });
  assert.throws(() => state.hooks.prepareCommit(fixture(), context()), /cannot preserve/u);
  assert.equal(state.commits, 0);
  state.stop(); assert.throws(() => state.hooks.prepareCommit(fixture(), context()), /no longer current/u);
});
