import test from "node:test";
import assert from "node:assert/strict";
import { renderResearchUiMarkup } from "../experiment-planner/web/src/research/ui-view.js";

test("the separate visual preview and custom input bindings remain accessible in the Ledger", () => {
  const markup = renderResearchUiMarkup("tauri");
  assert.equal([...markup.matchAll(/<dialog\b/gu)].length, [...markup.matchAll(/<\/dialog>/gu)].length,
    "dialog markup must have balanced element boundaries");
  const dialog = markup.match(/<dialog id="binding-capture-dialog"[\s\S]*?<\/dialog>/u)[0];
  assert.deepEqual([...dialog.matchAll(/data-binding-capture-target="(\w+)"/gu)].map(match => match[1]).sort(), ["down", "left", "right", "up"]);
  const area = dialog.match(/<div class="dialog-content binding-capture-area"[\s\S]*?<\/div>/u)[0];
  assert.doesNotMatch(area, /<button/u);
  assert.match(dialog, /class="binding-centre-pending" disabled/u);
  assert.doesNotMatch(markup, /id="preview-input-menu"/u);
  assert.match(markup, /id="flubber-window-open"[^>]*aria-label="Show Visual Feedback Preview"/u);
  const inputSheet = markup.slice(markup.indexOf('id="setup-panel-input"'), markup.indexOf('data-setup-section="feedback"'));
  for (const direction of ["up", "down", "left", "right"]) {
    assert.match(inputSheet, new RegExp(`data-binding-direction="${direction}"[^>]*aria-controls="binding-capture-dialog"`, "u"));
  }
  assert.match(dialog, /individual axis directions cannot be assigned here/u);
});
