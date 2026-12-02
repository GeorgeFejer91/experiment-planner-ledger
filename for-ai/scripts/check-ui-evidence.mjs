import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";

const uiPaths = [
  "experiment-planner/web", "experiment-planner/desktop", "native/src/lib.rs",
  "native/src/research_desktop.rs", "native/tauri.conf.json", "native/tauri.windows.conf.json",
  ":(exclude,glob)**/*.md",
];
const targets = ["browser", "webview", "installed-laptop"];
const evidence = ".for-ai-local";
const ticket = `${evidence}/ui-evidence-gate.json`;
const pngSignature = Buffer.from("89504e470d0a1a0a", "hex");
const git = (...args) => execFileSync("git", args);
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const parse = (path) => JSON.parse(readFileSync(path, "utf8"));
const fail = (message) => { throw new Error(message); };

function save(record) {
  mkdirSync(evidence, { recursive: true });
  writeFileSync(ticket, `${JSON.stringify(record, null, 2)}\n`);
}

function stagedUI() {
  return git("diff", "--cached", "--no-renames", "--no-ext-diff", "--no-textconv", "--binary", "--", ...uiPaths);
}

function requireMatchingWorkingTree() {
  if (git("diff", "--name-only", "--", ...uiPaths).length ||
    git("ls-files", "--others", "--exclude-standard", "--", ...uiPaths).length) {
    fail("Stage the affected UI files before verifying. The working UI must match the staged UI.");
  }
}

function artifact(path, publishedAfter) {
  const file = realpathSync.native(path);
  const location = relative(realpathSync.native(evidence), file);
  if (!location || isAbsolute(location) || location === ".." || location.startsWith(`..${sep}`)) {
    fail("Visual evidence files must stay inside .for-ai-local/.");
  }
  const info = statSync(file);
  if (!info.isFile() || !info.size) fail(`Empty or invalid visual evidence file: ${path}`);
  if (info.mtimeMs < publishedAfter) fail(`${path} predates the verification run.`);
  const bytes = readFileSync(file);
  return { bytes, path: file, sha256: sha256(bytes) };
}

function recordChecks(manifest, record) {
  const file = artifact(manifest, 0);
  const { checks } = JSON.parse(file.bytes.toString("utf8"));
  if (!Array.isArray(checks) || checks.length === 0) fail("List the rendered checks in the evidence manifest.");
  const passedTargets = new Set();
  const hashes = { [file.path]: file.sha256 };
  for (const check of checks) {
    const { target, surface, state, width, height, inspected, pretext, accordion, overflow, screenshot, measurements } = check;
    if (!targets.includes(target) || !surface?.trim() || !state?.trim() ||
      ![width, height].every((value) => Number.isInteger(value) && value > 0) ||
      inspected !== true || overflow !== "pass" ||
      ![pretext, accordion].every((result) => ["pass", "not-applicable"].includes(result))) {
      fail("Each visual check needs a target, surface, state, window dimensions, inspected screenshot and passing layout results.");
    }
    const shot = artifact(resolve(dirname(file.path), screenshot), record.startedAt);
    const geometry = artifact(resolve(dirname(file.path), measurements), record.startedAt);
    if (!shot.bytes.subarray(0, pngSignature.length).equals(pngSignature)) fail(`${screenshot} is not a PNG screenshot.`);
    const parsedGeometry = JSON.parse(geometry.bytes.toString("utf8"));
    if (!parsedGeometry || typeof parsedGeometry !== "object" || !Object.keys(parsedGeometry).length) {
      fail(`${measurements} must contain rendered geometry results.`);
    }
    hashes[shot.path] = shot.sha256;
    hashes[geometry.path] = geometry.sha256;
    passedTargets.add(target);
  }
  for (const target of record.targets) {
    if (!passedTargets.has(target)) fail(`Missing checks for ${target}.`);
  }
  return hashes;
}

function run([command, ...args]) {
  if (![undefined, "start", "record", "skip"].includes(command)) fail("Use start, record, or skip.");
  const patch = stagedUI();
  if (!patch.length) {
    if (command) fail("No UI files are staged.");
    return;
  }
  const fingerprint = createHash("sha256")
    .update(patch)
    .update(git("ls-files", "--stage", "-z", "--", ...uiPaths))
    .digest("hex");
  if (command === "start") {
    if (!args.length || args.some((target) => !targets.includes(target))) {
      fail(`List the affected targets: ${targets.join(", ")}.`);
    }
    requireMatchingWorkingTree();
    save({ fingerprint, startedAt: Date.now(), targets: [...new Set(args)] });
    console.log("Verification started. Capture and inspect fresh screenshots and geometry for each affected target.");
    return;
  }
  if (command === "skip") {
    const reason = args.join(" ").trim();
    if (!reason) fail("Explain why this minor UI edit qualifies for a skip.");
    save({ fingerprint, skip: reason });
    console.log(`Minor UI edit skip recorded: ${reason}`);
    return;
  }

  let record;
  try { record = parse(ticket); } catch (error) {
    if (error.code !== "ENOENT") throw error;
    fail("Missing visual evidence. See for-ai/VERIFICATION.md for verification and minor-edit skips.");
  }
  if (record.fingerprint !== fingerprint) fail("The staged UI changed after the evidence or skip was recorded.");
  if (command === "record") {
    if (args.length !== 1 || !record.startedAt) fail("Start verification, then record one evidence manifest.");
    requireMatchingWorkingTree();
    save({ ...record, hashes: recordChecks(args[0], record) });
    console.log("Visual evidence recorded for the staged UI change.");
    return;
  }
  if (record.skip?.trim()) {
    console.log(`Visual verification skipped for minor UI edit: ${record.skip}`);
    return;
  }
  if (!Object.keys(record.hashes ?? {}).length) fail("Missing visual evidence. Record the completed verification before committing.");
  for (const [path, hash] of Object.entries(record.hashes)) {
    if (artifact(path, 0).sha256 !== hash) fail(`Visual evidence changed after recording: ${path}`);
  }
  console.log("Visual evidence verified for the staged UI change.");
}

try { run(process.argv.slice(2)); } catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
