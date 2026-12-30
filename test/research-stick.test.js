import test from "node:test";
import assert from "node:assert/strict";
import { createInputBindingPreset, validateInputBindingV1 } from "../experiment-planner/web/src/research/contracts.js";
import { ResearchInputController } from "../experiment-planner/web/src/research/input-controller.js";

const stickCalibration = { version: 1, method: "manual", deadzone: 0.05, square: true };
const { stickCalibration: initial, ...stick } = createInputBindingPreset("gamepadRightStick");
test("new stick presets use square mapping without an assumed drift measurement", () => {
  assert.deepEqual(initial, { version: 1, method: "manual", deadzone: 0, square: true });
});
const calibrated = { ...stick, stickCalibration };

test("stick calibration is strict, analog only, and absent on historical bindings", () => {
  assert.deepEqual(validateInputBindingV1(calibrated), calibrated);
  assert.equal(Object.hasOwn(validateInputBindingV1(stick), "stickCalibration"), false);
  for (const invalid of [null, { version: 2 }, { method: "unknown" }, { deadzone: -1 }, { deadzone: 0.51 },
    { deadzone: NaN }, { square: 1 }, { extra: 1 }]) {
    assert.throws(() => validateInputBindingV1({ ...stick,
      stickCalibration: invalid && { ...stickCalibration, ...invalid } }));
  }
  for (const preset of ["pointerGrid", "gamepadDpad", "arrowKeys"]) {
    assert.throws(() => validateInputBindingV1({ ...createInputBindingPreset(preset), stickCalibration }));
  }
});

test("right stick uses a single scaled radial deadzone and preserves direction to the square", () => {
  let axes;
  const controller = new ResearchInputController({ binding: calibrated, getGamepads: () => [{ index: 0, axes }] });
  function check(x, y, expectedX, expectedY) {
    axes = [1, 1, x, -y];
    const point = controller.pollGamepads();
    assert.ok(Math.abs(point.x - expectedX) < 1e-10 && Math.abs(point.y - expectedY) < 1e-10, JSON.stringify(point));
    assert.equal(point.inputActive, expectedX !== 0 || expectedY !== 0);
  }
  check(0, 0, 0, 0);
  check(.03, .04, 0, 0);
  check(.08, .06, .05 / .95, .75 * .05 / .95);
  check(.525, 0, .5, 0);
  check(.751, .661, 1, .661 / .751);
  for (const i of [-1, 1]) for (const j of [-1, 1]) check(i * Math.SQRT1_2, j * Math.SQRT1_2, i, j);
  controller.setBinding({ ...stick, stickCalibration: { ...stickCalibration, square: false } });
  check(.6, -.8, .6, -.8);
  controller.setBinding(stick);
  check(.09, .65, 0, .65);
});
