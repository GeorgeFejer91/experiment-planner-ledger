import test from "node:test";
import assert from "node:assert/strict";
import { createLedgerPageLayout, packLedgerPageItems } from "../experiment-planner/web/src/research/ledger-page-layout.js";
import { chooseLargestFittingSize } from "../experiment-planner/web/src/research/text-fit.js";

test("ledger page packing preserves item order and merges boxes when room grows", () => {
  const items = [2, 3, 4, 1];
  const pack = capacity => packLedgerPageItems(items, page => page.reduce((sum, value) => sum + value, 0) <= capacity);
  assert.deepEqual(pack(6), [[2, 3], [4, 1]]);
  assert.deepEqual(pack(10), [[2, 3, 4, 1]]);
  assert.deepEqual(pack(3), [[2], [3], [4], [1]], "an indivisible oversized box remains its own page");
});

test("ledger defers page measurement until the native select popup closes", () => {
  class Observer {
    observe() {}
    disconnect() {}
  }
  const frames = new Map();
  let nextFrame = 0;
  const view = {
    CSS: { supports: selector => selector === "selector(select:open)" },
    HTMLElement: class {},
    ResizeObserver: Observer,
    MutationObserver: Observer,
    requestAnimationFrame(callback) {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancelAnimationFrame(id) { frames.delete(id); },
  };
  let pickerOpen = true;
  let pageReads = 0;
  const root = {
    dataset: { plannerInterface: "ledger" },
    ownerDocument: { defaultView: view },
    querySelector(selector) {
      if (selector === "select:open") return pickerOpen ? {} : null;
      if (selector.startsWith(".ledger-page ")) pageReads += 1;
      return null;
    },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
  };
  const runFrame = () => {
    const callbacks = [...frames.values()];
    frames.clear();
    callbacks.forEach(callback => callback());
  };
  const layout = createLedgerPageLayout(root);

  runFrame();
  layout.refresh();
  runFrame();
  assert.equal(pageReads, 0, "an open picker survives queued layout refreshes");
  assert.equal(frames.size, 1, "refreshes coalesce while the picker is open");

  pickerOpen = false;
  runFrame();
  assert.equal(pageReads, 1, "the queued refresh runs after the picker closes");
  assert.equal(frames.size, 0);

  pickerOpen = true;
  layout.refresh();
  runFrame();
  layout.destroy();
  assert.equal(frames.size, 0, "destroy cancels a deferred refresh");
});

test("bounded text fitting chooses the largest readable size and reports an explicit floor failure", () => {
  assert.deepEqual(chooseLargestFittingSize({ min: 12, preferred: 18, fits: size => size <= 15 }), { size: 15, state: "fit" });
  assert.deepEqual(chooseLargestFittingSize({ min: 12, preferred: 18, fits: () => false }), { size: 12, state: "no-fit" });
  assert.deepEqual(chooseLargestFittingSize({ min: 12, preferred: 18, fits: () => true }), { size: 18, state: "fit" });
});
