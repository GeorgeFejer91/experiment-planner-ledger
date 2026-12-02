import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, realpathSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

test("the Git hook requires fresh, intact evidence for the staged UI and lets documentation through", (t) => {
  const parent = realpathSync(tmpdir());
  const cwd = mkdtempSync(join(parent, "planner-ui-evidence-"));
  t.after(() => {
    assert.equal(dirname(realpathSync(cwd)), parent);
    rmSync(cwd, { recursive: true, force: true });
  });
  const script = "for-ai/scripts/check-ui-evidence.mjs";
  const hooks = "for-ai/hooks";
  const ui = "experiment-planner/web/research.css";
  for (const dir of [dirname(script), hooks, dirname(ui), ".for-ai-local"]) mkdirSync(join(cwd, dir), { recursive: true });
  for (const path of [script, `${hooks}/pre-commit`]) copyFileSync(new URL(`../${path}`, import.meta.url), join(cwd, path));
  chmodSync(join(cwd, `${hooks}/pre-commit`), 0o755);
  const run = (command, ...args) => {
    const { status, stdout, stderr, error } = spawnSync(command, args, { cwd, encoding: "utf8" });
    if (error) throw error;
    return { status, output: stdout + stderr };
  };
  const pass = (result) => assert.equal(result.status, 0, result.output);
  const fail = (result, message) => {
    assert.notEqual(result.status, 0, result.output);
    assert.match(result.output, message);
  };
  const git = (...args) => run("git", ...args);
  const gate = (...args) => run(process.execPath, script, ...args);
  const write = (path, contents) => writeFileSync(join(cwd, path), contents);
  const stage = (...paths) => pass(git("add", ...paths));
  const commit = () => git("-c", "commit.gpgsign=false", "commit", "-m", "Test change");
  pass(git("init", "-q"));
  pass(git("config", "user.name", "Evidence Test"));
  pass(git("config", "user.email", "evidence@example.test"));
  pass(git("config", "core.hooksPath", hooks));
  write("README.md", "Documentation only\n");
  stage("README.md");
  pass(commit());

  write(ui, "body { color: red; }\n");
  stage(ui);
  fail(commit(), /Missing visual evidence/u);

  const manifest = ".for-ai-local/review.json";
  const screenshot = ".for-ai-local/panel.png";
  const measurements = ".for-ai-local/geometry.json";
  const check = { target: "browser", surface: "Planner", state: "compact settings", width: 540, height: 520,
    inspected: true, pretext: "pass", accordion: "pass", overflow: "pass", screenshot: "panel.png", measurements: "geometry.json" };
  write(manifest, JSON.stringify({ checks: [check] }));
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aBs0AAAAASUVORK5CYII=", "base64");
  write(screenshot, png);
  utimesSync(join(cwd, screenshot), 0, 0);
  pass(gate("start", "browser", "webview"));
  write(measurements, JSON.stringify({ panel: { clientWidth: 540, scrollWidth: 540 } }));
  fail(gate("record", manifest), /predates the verification run/u);
  write(screenshot, png);
  fail(gate("record", manifest), /Missing checks for webview/u);
  write(manifest, JSON.stringify({ checks: [check, { ...check, target: "webview" }] }));
  pass(gate("record", manifest));
  write(measurements, "{\"changed\":true}");
  fail(commit(), /Visual evidence changed/u);
  pass(gate("record", manifest));
  write(ui, "body { color: blue; }\n");
  stage(ui);
  fail(commit(), /staged UI changed/u);
  pass(gate("start", "browser", "webview"));
  write(screenshot, png);
  write(measurements, JSON.stringify({ panel: { clientWidth: 540, scrollWidth: 540 } }));
  pass(gate("record", manifest));
  pass(commit());

  write(ui, "body { color: blue; }\n/* Fix typo in a comment. */\n");
  stage(ui);
  fail(gate("skip"), /Explain why/u);
  pass(gate("skip", "Comment spelling correction only"));
  write(ui, "body { color: blue; }\n/* Fix another typo. */\n");
  stage(ui);
  fail(commit(), /staged UI changed/u);
  pass(gate("skip", "Comment spelling correction only"));
  pass(commit());
});
