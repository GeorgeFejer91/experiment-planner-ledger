import test from "node:test";
import assert from "node:assert/strict";
import { createPlannerContributionRegistry } from "../experiment-planner/web/src/research/planner-contributions.js";
import { unlockedSetupSections, createSetupConfirmationFlow, REQUIRED_SETUP_CONFIRMATIONS } from "../experiment-planner/web/src/research/setup-confirmation-flow.js";

function fixture() {
  const registry = createPlannerContributionRegistry();
  const inputSettings = { preset: "arrows", response: "stepwise" };
  const values = {};
  for (const segment of ["P1", "P2", "P3", "P4", "P5", "P6"]) {
    values[segment] = { revision: 0, enabled: segment !== "P6", pending: false,
      contribution: segment === "P6" ? null : { value: segment }, dependencyRevisions: [] };
    registry.register(segment, () => values[segment], { validateContribution: async () => true });
  }
  const flow = createSetupConfirmationFlow({
    acceptContribution: (segment) => registry.accept(segment), readAcceptance: () => registry.readAccepted(),
    readInputSettings: () => JSON.stringify(inputSettings),
  });
  return { registry, values, flow, inputSettings };
}

test("preconfigured values still require explicit owner confirmation, including the live preview", async () => {
  const { registry, flow } = fixture();
  assert.ok(flow.read().every(({ confirmed }) => !confirmed));
  for (const [id, nextSectionId] of [
    ["workspace", "stimuli"], ["stimuli", "layout"], ["layout", "input"], ["input", "feedback"], ["feedback", "review"],
  ]) {
    assert.deepEqual(await flow.confirm(id), { status: "confirmed", nextSectionId });
  }
  assert.deepEqual(REQUIRED_SETUP_CONFIRMATIONS, ["workspace", "questionnaires", "stimuli", "layout", "input", "feedback"]);
  assert.deepEqual(await flow.confirm("questionnaires"), { status: "confirmed", nextSectionId: null });
  assert.deepEqual(await flow.confirm("xr"), { status: "confirmed", nextSectionId: null });
  assert.equal(flow.read().find(({ id }) => id === "xr").status, "excluded");
  assert.equal(registry.readAccepted().entries.find(({ segment }) => segment === "P5").status, "accepted");
  await assert.rejects(flow.confirm("review"), /JSON save/);
});

test("Input Controls confirmation tracks its own settings independently of P5", async () => {
  const { registry, flow, inputSettings } = fixture();
  await flow.confirm("feedback");
  assert.equal(flow.inputStatus(), "missing");
  await flow.confirm("input");
  registry.invalidateAcceptance("P5");
  assert.equal(flow.inputStatus(), "accepted");
  inputSettings.response = "continuous";
  assert.equal(flow.inputStatus(), "stale");
  inputSettings.response = "stepwise";
  assert.equal(flow.inputStatus(), "stale");
  await flow.confirm("input");
  inputSettings.preset = "wasd";
  assert.equal(flow.inputStatus(), "stale");
  await flow.confirm("input");
  flow.resetInput();
  assert.equal(flow.inputStatus(), "missing");
});

test("reopening a confirmed section is read-only; real edits and dependency changes expire its check", async () => {
  const { registry, values, flow } = fixture();
  values.P3.dependencyRevisions = [{ segment: "P1", revision: 0 }];
  await flow.confirm("workspace");
  await flow.confirm("stimuli");
  assert.deepEqual(await flow.confirm("workspace"), { status: "unchanged" });
  assert.ok(flow.read().find(({ id }) => id === "workspace").confirmed);
  values.P1.revision += 1;
  values.P1.contribution.value = "changed";
  registry.changed("P1");
  assert.equal(flow.read().find(({ id }) => id === "workspace").confirmed, false);
  assert.equal(flow.read().find(({ id }) => id === "stimuli").confirmed, false);
});

test("validation failure keeps the section open and never synthesizes a check", async () => {
  const { values, flow } = fixture();
  values.P2.pending = true;
  const result = await flow.confirm("questionnaires");
  assert.equal(result.status, "error");
  assert.equal(result.nextSectionId, undefined);
  assert.match(flow.read().find(({ id }) => id === "questionnaires").error, /edits/);
  values.P2.pending = false;
  assert.equal((await flow.confirm("questionnaires")).status, "confirmed");
  assert.equal(flow.read().find(({ id }) => id === "questionnaires").error, null);
});

test("pending confirmation blocks duplicate clicks, detects a stale receipt, and teardown suppresses notifications", async () => {
  let finish;
  let status = "missing";
  let notifications = 0;
  const flow = createSetupConfirmationFlow({
    acceptContribution: () => new Promise((resolve) => { finish = resolve; }),
    readAcceptance: () => ({ entries: [{ segment: "P1", status }] }),
    onChange: () => { notifications += 1; },
  });
  const first = flow.confirm("workspace");
  assert.equal(flow.read()[0].busy, true);
  assert.deepEqual(await flow.confirm("workspace"), { status: "busy" });
  finish();
  assert.equal((await first).status, "error");
  assert.equal(flow.read()[0].confirmed, false);
  const second = flow.confirm("workspace");
  const beforeDestroy = notifications;
  flow.destroy();
  status = "accepted";
  finish();
  assert.deepEqual(await second, { status: "disposed" });
  assert.equal(notifications, beforeDestroy);
});

test("Ledger unlocks one visible section at a time and stops at the first expired confirmation", async () => {
  const { flow, registry, values, inputSettings } = fixture();
  const order = ["workspace", "stimuli", "layout", "input", "feedback", "review"];
  const unlocked = () => unlockedSetupSections(flow.read());
  assert.deepEqual(unlocked(), ["workspace"]);
  for (const [index, section] of order.slice(0, -1).entries()) {
    await flow.confirm(section);
    assert.deepEqual(unlocked(), order.slice(0, index + 2));
  }
  inputSettings.preset = "wasd";
  assert.deepEqual(unlocked(), order.slice(0, 4));
  assert.equal(flow.read().find(({ id }) => id === "layout").confirmed, true);
  await flow.confirm("input");
  assert.deepEqual(unlocked(), order);
  values.P1.revision++;
  values.P1.contribution.value = "edited";
  registry.changed("P1");
  assert.deepEqual(unlocked(), ["workspace"]);
  values.P1.pending = true;
  assert.equal((await flow.confirm("workspace")).status, "error");
  assert.deepEqual(unlocked(), ["workspace"]);
});
