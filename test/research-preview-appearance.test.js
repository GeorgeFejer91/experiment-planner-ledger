import test from "node:test";
import assert from "node:assert/strict";
import { affectPaletteColor } from "../experiment-planner/web/src/math.js";
import { PREVIEW_GREY, PREVIEW_ANCHORS, parsePreviewNumber, randomPreviewAnchors, previewPaletteColor, resolveFeedbackFill } from "../experiment-planner/web/src/research/preview-appearance.js";

const colors = { up: "#ff0000", right: "#00ff00", down: "#0000ff", left: "#ffffff" };

test("Flubber follows the axes palette at and just beside the origin", () => {
  const state = { x: 0, y: 0, colors: { ...colors, idle: "#0000ff" }, saturation: 1,
    colorMappingEnabled: true, saturationMappingEnabled: true };
  for (const [x, expected] of [[0, "rgb(183 183 183)"], [0.001, "rgb(0 255 0)"]]) {
    const mapped = affectPaletteColor(x, 0, state.colors, state.saturation);
    assert.equal(resolveFeedbackFill({ ...state, x }, "axes", mapped), expected);
  }
});

test("Flubber uses the corner blend at the origin with mapped or fixed saturation", () => {
  const state = { x: 0, y: 0, colors: { ...colors, left: "#ff0000", idle: "#0000ff" },
    colorMappingEnabled: true, saturationMappingEnabled: true, saturation: 1 };
  assert.equal(resolveFeedbackFill(state, "corners"), "rgb(128 64 64)");
  const fixed = { ...state, saturationMappingEnabled: false, saturation: 0.25 };
  assert.equal(resolveFeedbackFill(fixed, "corners"), "rgb(128 96 96)");
  assert.equal(resolveFeedbackFill({ ...fixed, colorMappingEnabled: false }, "corners"), "rgb(191 191 255)");
});

test("numeric halo drafts reject empty/non-finite/negative values without an arbitrary input ceiling", () => {
  for (const value of ["", " ", NaN, Infinity, -Infinity, "Infinity", -1, null, undefined, {}, Symbol()]) {
    assert.equal(parsePreviewNumber(value), null);
  }
  for (const value of [0, 0.25, 240, 999, 1e300]) assert.equal(parsePreviewNumber(String(value)), value);
  assert.equal(parsePreviewNumber(0, 0.1), null);
});

test("Recolor explicitly generates one full RGB value for each anchor", () => {
  let calls = 0;
  assert.deepEqual(randomPreviewAnchors(bytes => {
    calls++; bytes.set([0, 1, 2, 255, 254, 253, 16, 32, 48, 128, 144, 160]); return bytes;
  }), { up: "#000102", right: "#fffefd", down: "#102030", left: "#8090a0" });
  assert.equal(calls, 1);
});

test("corner interpolation hits all four anchors and blends the center", () => {
  for (const [x, y, expected] of [[-1, 1, "255 0 0"], [1, 1, "0 255 0"], [1, -1, "0 0 255"], [-1, -1, "255 255 255"], [0, 0, "128 128 128"]]) {
    assert.equal(previewPaletteColor(x, y, colors, "corners"), `rgb(${expected})`);
  }
  assert.equal(previewPaletteColor(1, 1, colors, "corners", 0), "rgb(183 183 183)");
});

test("axes retain authoritative interpolation and neutral reset greys the entire map in either mode", () => {
  const grey = Object.fromEntries(PREVIEW_ANCHORS.map(id => [id, PREVIEW_GREY]));
  for (let x = -1; x <= 1; x += 0.25) for (let y = -1; y <= 1; y += 0.25) {
    assert.equal(previewPaletteColor(x, y, colors), affectPaletteColor(x, y, colors));
    for (const mode of ["axes", "corners"]) assert.equal(previewPaletteColor(x, y, grey, mode), "rgb(183 183 183)");
  }
});
