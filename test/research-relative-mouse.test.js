import test from "node:test";
import assert from "node:assert/strict";
import { createInputBindingPreset, validateInputBindingV1 } from "../experiment-planner/web/src/research/contracts.js";
import { ResearchInputController } from "../experiment-planner/web/src/research/input-controller.js";
import { relativeMousePoint } from "../experiment-planner/web/src/research/relative-mouse.js";

test("relative mouse is opt-in on the wire and strict, historical positions remain absolute", () => {
  const pointer = createInputBindingPreset("pointerGrid");
  assert.equal(Object.hasOwn(validateInputBindingV1(pointer), "mouseMotion"), false);
  const mouseMotion = { version: 1, fullScalePercent: 75 };
  const binding = { ...pointer, mouseMotion };
  assert.deepEqual(validateInputBindingV1(binding), binding);
  for (const invalid of [null, {}, { ...mouseMotion, version: 2 }, { ...mouseMotion, gain: 1 },
    ...[0, 9, 201, 60.5, "60"].map(fullScalePercent => ({version:1, fullScalePercent}))]) {
    assert.throws(() => validateInputBindingV1({ ...pointer, mouseMotion: invalid }));
  }
  assert.throws(() => validateInputBindingV1({ ...createInputBindingPreset("arrowKeys"), mouseMotion }));
});
test("relative mouse integrates both axes, caps jumps and reverses at the boundary", () => {
  const move = (point, dx, dy) => relativeMousePoint(point, dx, dy, 1000, 60);
  assert.deepEqual(move({x:0,y:0}, 10000, -150), {x:0.5,y:0.5});
  assert.deepEqual(move({x:0.9,y:-0.8}, 150, 150), {x:1,y:-1});
  assert.deepEqual(move({x:1,y:-1}, -75, -75), {x:0.75,y:-0.75});
  assert.deepEqual(relativeMousePoint({x:0,y:0}, 100, -100, 1000, 80), {x:0.25,y:0.25});
});

test("locked mouse ignores unlocked movement, initial jumps and clicks", () => {
  const target = new EventTarget();
  target.ownerDocument = { defaultView: { screen: { height: 1000 } }, pointerLockElement: null };
  const binding = { ...createInputBindingPreset("pointerGrid"), mouseMotion: { version: 1, fullScalePercent: 60 } };
  const controller = new ResearchInputController({ binding });
  controller.attach(target);
  const move = { type: "pointermove", pointerType: "mouse", movementX: 75, movementY: -150 };
  assert.equal(controller.handlePointer(move), false);
  target.ownerDocument.pointerLockElement = target;
  assert.equal(controller.handlePointer({ ...move, type: "pointerdown" }), false);
  assert.equal(controller.handlePointer(move), false);
  assert.equal(controller.state.inputActive, false);
  assert.equal(controller.handlePointer(move), true);
  assert.equal(controller.state.x, 0.25);
  assert.equal(controller.state.y, 0.5);
  assert.equal(controller.state.inputActive, true);
  target.ownerDocument.pointerLockElement = null;
  assert.equal(controller.handlePointer(move), false);
  assert.equal(controller.state.x, 0.25);
  controller.detach();
});
