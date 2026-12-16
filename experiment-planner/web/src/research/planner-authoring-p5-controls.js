import { MAPPING_FIELDS, UI_PRESET_IDS } from "./ui-contracts.js";
import { COLOR_FIELDS, GRID_CURSOR_SIZE_SLIDER_MAX, repeatDelaySliderAttributes } from "./feedback-controls-view.js";
import { DEFAULT_GRID_COLOR, DEFAULT_MAPPING_ENABLED, defaultFixedMappingValues, gridColorFeedbackFields } from "./feedback-settings.js";
import { createDefaultFlubberMappings, validateFlubberMapping } from "./mappings.js";

// Fixed owner controls, never selectors supplied by a command or another owner.
const numbers = {
  "visual.sizePercent": "visual-size", "visual.transparency": "visual-transparency",
  "visual.overlayPosition.x": "visual-position-x", "visual.overlayPosition.y": "visual-position-y",
  "visual.flubber.outlineThickness": "flubber-outline-thickness",
  "visual.grid.lineThickness": "grid-line-thickness", "visual.grid.outlineThickness": "grid-outline-thickness",
  "visual.grid.cursorSize": "grid-cursor-size", "presentation.halo.widthPercent": "preview-halo-size",
  "presentation.halo.steepness": "preview-halo-steepness", "response.fullSpanDurationMs": "preview-full-span-duration",
  "response.repeatDelayMs": "preview-repeat-delay",
};
const booleans = {
  "visual.gridEnabled": "visual-grid-visible", "visual.flubberEnabled": "visual-flubber-visible",
  "visual.hideFeedback": "visual-hide-feedback", "visual.lockPosition": "visual-lock-position",
  "visual.flubber.showOutline": "flubber-outline-visible", "visual.flubber.showHalo": "flubber-halo-visible",
  "visual.grid.showOutline": "grid-outline-visible", "presentation.halo.gradient": "preview-halo-gradient",
};
const radios = { previewColorAnchors: ["axes", "corners"], previewGridSizing: ["square", "custom"],
  previewHoldRule: ["separatePresses", "repeatWhileHeld"] };
const at = (object, path) => path.split(".").reduce((value, key) => value[key], object);
const put = (object, path, value) => {
  const keys = path.split("."), key = keys.pop();
  keys.reduce((item, name) => item[name], object)[key] = value;
};
const numeric = raw => raw.trim() !== "" && Number.isFinite(Number(raw)) ? Number(raw) : raw;
const color = raw => /^#[0-9a-f]{6}$/iu.test(raw.trim()) ? raw.trim().toLowerCase() : raw;
const v2 = path => path.startsWith("presentation.") || path.startsWith("response.");

export function createFeedbackMappingControls(root) {
  const field = (id, part) => root.querySelector(`#mapping-${id}-${part}`);
  const details = (spec, part) => root.querySelector(`[data-mapping="${spec.id}"] [data-mapping-${part}]`);
  const switches = legacy => ({
    ...Object.fromEntries(MAPPING_FIELDS.map(({ id, contractId }) => [contractId, legacy || field(id, "enabled").checked])),
    color: legacy || field("color", "enabled").checked,
  });
  let lastMappings = createDefaultFlubberMappings();
  let lastFixed = {};
  let lastBaseColor;
  let fixedEdited = false;

  function read(version, { preview = false } = {}) {
    const mappingEnabled = switches(version === 1);
    const mappings = {};
    const fixedMappingValues = {};
    for (const spec of MAPPING_FIELDS) {
      const { id, contractId, allowedMin, allowedMax } = spec;
      const enabled = mappingEnabled[contractId];
      if (enabled) {
        const draft = { min: numeric(details(spec, "min").value), max: numeric(details(spec, "max").value),
          drivenBy: details(spec, "driver").value, reverse: details(spec, "reverse").checked };
        try { lastMappings[contractId] = validateFlubberMapping(contractId, draft); }
        catch { /* The active draft remains visible and invalid for saving. */ }
        mappings[contractId] = preview ? lastMappings[contractId] : draft;
      } else {
        mappings[contractId] = lastMappings[contractId];
        const draft = numeric(field(id, "fixed").value);
        const valid = Number.isFinite(draft) && draft >= allowedMin && draft <= allowedMax;
        if (valid) lastFixed[contractId] = draft;
        fixedMappingValues[contractId] = preview ? lastFixed[contractId] : draft;
      }
    }
    const defaults = defaultFixedMappingValues(lastMappings, lastBaseColor);
    for (const { contractId } of MAPPING_FIELDS) {
      if (fixedMappingValues[contractId] === undefined) {
        fixedMappingValues[contractId] = lastFixed[contractId] ?? defaults[contractId];
      }
    }
    return { mappings, mappingEnabled, fixedMappingValues,
      versioned: version > 1 && (version === 4 || fixedEdited || Object.values(mappingEnabled).includes(false)) };
  }

  function sync(version) {
    const legacy = version === 1;
    const enabled = switches(legacy);
    const baseColor = color(root.querySelector("#color-idle-hex").value);
    const defaults = defaultFixedMappingValues(lastMappings, baseColor);
    if (baseColor !== lastBaseColor && /^#[0-9a-f]{6}$/u.test(baseColor)) {
      lastBaseColor = baseColor;
      lastFixed.saturation = defaults.saturation;
      field("saturation", "fixed").value = String(defaults.saturation);
    }
    field("color", "enabled").disabled = legacy;
    for (const spec of MAPPING_FIELDS) {
      const off = !enabled[spec.contractId];
      const input = field(spec.id, "fixed");
      field(spec.id, "enabled").disabled = legacy;
      if (off && input.disabled) input.value = String(lastFixed[spec.contractId] ?? defaults[spec.contractId]);
      input.disabled = !off;
      field(spec.id, "fixed-field").hidden = !off;
      for (const part of ["min", "max", "driver", "reverse"]) details(spec, part).disabled = off;
      details(spec, "meter").parentElement.hidden = off;
    }
  }

  function restore(draft, { replace = true } = {}) {
    if (replace) lastFixed = {};
    // Reopening a study must preserve its authored fixed value, including zero.
    lastBaseColor = color(draft.visual.colors.idle);
    fixedEdited = false;
    for (const spec of MAPPING_FIELDS) {
      const id = spec.contractId;
      try { lastMappings[id] = validateFlubberMapping(id, draft.mappings[id]); }
      catch { /* Typed authoring may commit an incomplete draft. */ }
      field(spec.id, "enabled").checked = draft.mappingEnabled?.[id] !== false;
      const input = field(spec.id, "fixed");
      const fixed = draft.fixedMappingValues?.[id];
      if (Number.isFinite(fixed) && fixed >= spec.allowedMin && fixed <= spec.allowedMax) lastFixed[id] = fixed;
      input.value = fixed === undefined ? "" : String(fixed);
      input.disabled = draft.mappingEnabled?.[id] !== false;
    }
    field("color", "enabled").checked = draft.mappingEnabled?.color !== false;
  }

  return { read, sync, restore, markFixedEdit() { fixedEdited = true; } };
}

/** Projection seam for the existing app closure. No mutable draft is stored here.
 * commitModel must only install the supplied, already detached model values.
 * onProjection is synchronous and must not reset inspection/RNG or call native IPC.
 */
export function createPlannerAuthoringP5Controls({ root, getModel, commitModel, onProjection, isCurrent = () => true,
  mappingControls = createFeedbackMappingControls(root) }) {
  if (!root?.querySelector || [getModel, commitModel, onProjection, isCurrent].some(hook => typeof hook !== "function")) {
    throw new TypeError("P5 controls require the root and synchronous owner hooks.");
  }
  if ([commitModel, onProjection].some(hook => hook.constructor.name === "AsyncFunction")) {
    throw new TypeError("P5 commit/projection hooks must be synchronous.");
  }
  function locate() {
    const controls = new Map();
    const find = selector => {
      const control = root.querySelector(selector);
      if (!control || !control.isConnected || typeof control.value !== "string" || typeof control.cloneNode !== "function") {
        throw new TypeError(`P5 control is unavailable: ${selector}`);
      }
      controls.set(selector, control);
      return control;
    };
    for (const id of [...Object.values(numbers), ...Object.values(booleans), "input-preset", "input-step-size",
      "preview-tile-count", "preview-tile-columns", "preview-tile-rows"]) find(`#${id}`);
    for (const { id } of COLOR_FIELDS) { find(`#color-${id}`); find(`#color-${id}-hex`); }
    find("#color-grid"); find("#color-grid-hex");
    for (const spec of MAPPING_FIELDS) for (const part of ["min", "max", "driver", "reverse"]) {
      find(`[data-mapping="${spec.id}"] [data-mapping-${part}]`);
    }
    for (const { id } of MAPPING_FIELDS) { find(`#mapping-${id}-enabled`); find(`#mapping-${id}-fixed`); }
    find("#mapping-color-enabled");
    for (const [name, values] of Object.entries(radios)) for (const value of values) find(`input[name="${name}"][value="${value}"]`);
    return { controls, id: id => controls.get(`#${id}`), mapping: (spec, part) => controls.get(`[data-mapping="${spec.id}"] [data-mapping-${part}]`),
      radio: (name, value) => controls.get(`input[name="${name}"][value="${value}"]`) };
  }
  function readDraft() {
    const controls = locate(), model = getModel();
    const selected = name => radios[name].filter(value => controls.radio(name, value).checked);
    const selection = name => { const values = selected(name); return values.length === 1 ? values[0] : ""; };
    const input = structuredClone(model.inputBinding);
    if (input.kind === "digital") input.stepSize = numeric(controls.id("input-step-size").value);
    const preset = controls.id("input-preset").value;
    if (preset !== (UI_PRESET_IDS[input.preset] ?? "custom")) {
      // Preserve the inconsistent UI selection visibly as an invalid preset.
      input.preset = `mismatched-ui-preset:${preset}`;
    }
    const { mappings, mappingEnabled, fixedMappingValues, versioned } = mappingControls.read(model.feedbackSettingsVersion);
    const draft = { input, visual: { overlayPosition: {}, flubber: {}, grid: {}, colors: {} }, mappings };
    if (model.feedbackSettingsVersion > 1) Object.assign(draft, { schema: "affect-research-feedback",
      ...gridColorFeedbackFields(versioned ? 4 : model.feedbackSettingsVersion, color(controls.id("color-grid-hex").value)),
      ...(versioned ? { mappingEnabled, fixedMappingValues } : {}),
      presentation: { renderer: model.feedbackPreviewMode === "face" ? "procedural-face" : model.feedbackPreviewMode,
        colorAnchors: selection("previewColorAnchors"), labels: { axes: Object.fromEntries(model.previewAxisLabels),
          corners: Object.fromEntries(model.previewCornerLabels) }, halo: {} },
      response: { mode: model.responsePreviewMode, grid: {}, holdRule: selection("previewHoldRule") } });
    for (const [path, id] of Object.entries(numbers)) {
      if (v2(path) && model.feedbackSettingsVersion === 1) continue;
      let value = numeric(controls.id(id).value);
      if (path === "visual.transparency") value = model.restoredTransparency?.raw === controls.id(id).value
        ? model.restoredTransparency.value : typeof value === "number" ? value / 100 : value;
      put(draft, path, value);
    }
    for (const [path, id] of Object.entries(booleans)) {
      if (!v2(path) || model.feedbackSettingsVersion > 1) put(draft, path, controls.id(id).checked);
    }
    for (const { id } of COLOR_FIELDS) draft.visual.colors[id] = color(controls.id(`color-${id}-hex`).value);
    if (model.feedbackSettingsVersion > 1) {
      const mode = selection("previewGridSizing"), steps = numeric(controls.id("preview-tile-count").value);
      for (const axis of ["columns", "rows"]) draft.response.grid[axis] = mode === "square"
        ? typeof steps === "number" ? 2 * steps + 1 : steps
        : mode === "custom" ? numeric(controls.id(`preview-tile-${axis}`).value) : "";
    }
    return draft;
  }
  function readDigitalStep() {
    // Exactly resetBindingsToPreset/numberValue semantics, including empty => 0.
    const value = Number(locate().id("input-step-size").value);
    return Math.max(0.001, Math.min(1, Number.isFinite(value) ? value : 0.1));
  }
  function prepareCommit(candidate, context) {
    if (!isCurrent() || !context.isCurrent() || context.signal?.aborted) throw new TypeError("P5 owner is no longer current.");
    const controls = locate(), previous = getModel(), draft = structuredClone(candidate), writes = [];
    const model = { feedbackSettingsVersion: draft.version ?? 1, inputBinding: structuredClone(draft.input),
      feedbackPreviewMode: previous.feedbackPreviewMode, responsePreviewMode: previous.responsePreviewMode,
      previewAxisLabels: new Map(previous.previewAxisLabels), previewCornerLabels: new Map(previous.previewCornerLabels),
      restoredTransparency: previous.restoredTransparency ? { ...previous.restoredTransparency } : null };
    const write = (control, property, value, rangeAttributes) => {
      const probe = control.cloneNode(true);
      Object.assign(probe, rangeAttributes);
      probe[property] = value;
      if (property === "value" && probe.value !== String(value)) {
        throw new TypeError(`P5 control cannot preserve the prepared value: ${control.id || control.name}`);
      }
      writes.push({ control, property, value, rangeAttributes });
      return probe[property];
    };
    const setValue = (id, value, rangeAttributes) => write(controls.id(id), "value", String(value), rangeAttributes);
    const select = (name, value) => radios[name].forEach(option => write(controls.radio(name, option), "checked", option === value));
    if (draft.input.preset === `mismatched-ui-preset:${controls.id("input-preset").value}`) {
      model.inputBinding = structuredClone(previous.inputBinding);
    } else setValue("input-preset", UI_PRESET_IDS[draft.input.preset] ?? (draft.input.preset === "custom" ? "custom" : ""));
    if (draft.input.kind === "digital") setValue("input-step-size", draft.input.stepSize);
    for (const [path, id] of Object.entries(numbers)) {
      if (v2(path) && model.feedbackSettingsVersion === 1) continue;
      const value = at(draft, path), display = path === "visual.transparency" && typeof value === "number" ? value * 100 : value;
      const rangeAttributes = controls.id(id).type === "range"
        ? { step: id.endsWith("duration") ? "1" : "any" }
        : undefined;
      if (rangeAttributes && id === "grid-cursor-size" && typeof display === "number") {
        rangeAttributes.max = String(Math.max(GRID_CURSOR_SIZE_SLIDER_MAX, display));
      }
      if (rangeAttributes && id === "preview-repeat-delay" && typeof display === "number") {
        Object.assign(rangeAttributes, repeatDelaySliderAttributes(display));
      }
      const raw = setValue(id, display, rangeAttributes);
      if (path === "visual.transparency") model.restoredTransparency = typeof value === "number" ? { raw, value } : null;
    }
    for (const [path, id] of Object.entries(booleans)) {
      if (!v2(path) || model.feedbackSettingsVersion > 1) write(controls.id(id), "checked", at(draft, path));
    }
    for (const { id } of COLOR_FIELDS) {
      const value = draft.visual.colors[id];
      setValue(`color-${id}-hex`, value);
      // Invalid text remains authoritative; a type=color widget cannot hold it.
      if (/^#[0-9a-f]{6}$/u.test(value)) setValue(`color-${id}`, value);
    }
    const gridColor = draft.gridColor ?? DEFAULT_GRID_COLOR;
    setValue("color-grid-hex", gridColor);
    if (/^#[0-9a-f]{6}$/u.test(gridColor)) setValue("color-grid", gridColor);
    for (const spec of MAPPING_FIELDS) {
      const mapping = draft.mappings[spec.contractId];
      for (const [part, key] of [["min", "min"], ["max", "max"], ["driver", "drivenBy"], ["reverse", "reverse"]]) {
        write(controls.mapping(spec, part), part === "reverse" ? "checked" : "value", part === "reverse" ? mapping[key] : String(mapping[key]));
      }
    }
    if (model.feedbackSettingsVersion > 1) {
      const { presentation, response } = draft;
      model.feedbackPreviewMode = presentation.renderer === "procedural-face" ? "face" : presentation.renderer;
      model.responsePreviewMode = response.mode;
      model.previewAxisLabels = new Map(Object.entries(presentation.labels.axes));
      model.previewCornerLabels = new Map(Object.entries(presentation.labels.corners));
      select("previewColorAnchors", presentation.colorAnchors);
      select("previewHoldRule", response.holdRule);
      const { columns, rows } = response.grid;
      const square = Number.isInteger(columns) && columns >= 3 && columns <= 2001 && columns % 2 === 1 && columns === rows;
      select("previewGridSizing", square ? "square" : "custom");
      setValue("preview-tile-columns", columns); setValue("preview-tile-rows", rows);
      if (square) setValue("preview-tile-count", (columns - 1) / 2);
    }
    const projection = structuredClone({ contribution: context.contribution, issues: context.issues });
    let committed = false, projected = false;
    return Object.freeze({
      isCurrent: () => !committed && isCurrent() && context.isCurrent() && !context.signal?.aborted
        && [...controls.controls].every(([selector, control]) => control.isConnected && root.querySelector(selector) === control),
      commit() {
        if (committed) return;
        committed = true;
        for (const { control, property, value, rangeAttributes } of writes) {
          Object.assign(control, rangeAttributes);
          control[property] = value;
        }
        mappingControls.restore(draft, { replace: projection.contribution !== null });
        commitModel(model);
      },
      afterCommit() { if (committed && !projected) { projected = true; onProjection(projection); } },
    });
  }
  return Object.freeze({ readDraft, readDigitalStep, prepareCommit });
}
