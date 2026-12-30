import test from "node:test";
import assert from "node:assert/strict";
import { createStickCalibration, connectStickCalibration } from "../experiment-planner/web/src/research/stick-calibration.js";

function simulate() {
  const sample = createStickCalibration();
  let time = 0, result;
  return (x, y, duration = 100) => {
    for (let ms = 0; ms < duration; ms += 100) {
      result = sample(x, y, time);
      time += 100;
      if (result.deadzone !== undefined || result.error) break;
    }
    return result;
  };
}

function run(sample) {
  sample(1, 0);
  sample(.01, 0, 6000);
  for (const [x, y] of [[1,0], [0,1], [-1,0], [0,-1]]) {
    sample(x, y);
    sample(.03, .04, 1300);
  }
  for (let i = 0; i < 16; i++) sample(Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4));
}

test("automatic calibration samples only settled rests and validates independently", () => {
  const sample = simulate();
  run(sample);
  assert.equal(sample(.02, 0, 2500).deadzone, .06);
});

test("unstable validation, sustained drift and invalid samples do not produce a threshold", () => {
  const sample = simulate();
  run(sample);
  assert.ok(sample(.1, .05, 2500).error);
  const drifting = simulate();
  drifting(1, 0);
  assert.ok(drifting(.24, .01, 9000).error);
  assert.ok(simulate()(NaN, 0).error);
});

test("a resting or wrong stick cannot complete the movement checks", () => {
  const sample = simulate();
  assert.equal(sample(0,0,5000).deadzone, undefined);
  sample(1,0);
  sample(0,0,6200);
  assert.equal(sample(0,1,2000).deadzone, undefined);
  assert.ok(sample(0,0,90000).error);
});

function desktopCalibration(t) {
  const elements = new Map(), lifetime = new AbortController();
  const element = id => {
    if (!elements.has(id)) elements.set(id, Object.assign(new EventTarget(), {
      focus() {}, closest: () => element("details"),
    }));
    return elements.get(id);
  };
  let now = 0, committed;
  t.mock.method(performance, "now", () => now);
  const oldWindow = globalThis.window;
  globalThis.window = new EventTarget();
  t.after(() => {
    lifetime.abort();
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  const control = connectStickCalibration({
    desktop: true, root: { querySelector: element }, grid: element("grid"),
    getBinding: () => ({ kind: "analog", preset: "gamepadRightStick",
      axes: { x: { index: 2 }, y: { index: 3, invert: true } } }),
    commit: result => { committed = result; }, signal: lifetime.signal, refresh() {},
  });
  element("#stick-start").dispatchEvent(new Event("click"));
  return {
    control,
    tick: (web, native, count = 1) => {
      for (let i = 0; i < count; i++) {
        now += 100;
        control.browser(web && { index: 0, id: "pad", axes: [0, 0, web[0], -web[1]] });
        control.native({ rawStick: native, deviceEpoch: 5 });
      }
    },
    apply() {
      assert.equal(committed, undefined);
      assert.equal(element("#stick-apply").hidden, false, element("#stick-status").textContent);
      element("#stick-apply").dispatchEvent(new Event("click"));
      return committed;
    },
  };
}

test("WebView stick completes desktop calibration when XInput has no readings", t => {
  const { tick, apply } = desktopCalibration(t);
  const move = (x, y, duration = 100) => tick([x,y], undefined, duration / 100);
  run(move);
  move(0, 0, 2400);
  assert.deepEqual(apply(), { version: 1, method: "restP999", square: true, deadzone: .06 });
});

test("desktop prefers native motion and ignores a noisy WebView during measurement", t => {
  const { tick, apply } = desktopCalibration(t);
  const move = (x, y, duration = 100) => tick([1,0], [x,y], duration / 100);
  run(move);
  move(0, 0, 2400);
  assert.equal(apply().deadzone, .06);
});

test("losing the chosen desktop feed cancels instead of switching controllers", t => {
  const { tick, control } = desktopCalibration(t);
  tick([1,0], undefined, 4);
  assert.equal(control.measuring, true);
  tick(undefined, [1,0]);
  assert.equal(control.measuring, false);
});
