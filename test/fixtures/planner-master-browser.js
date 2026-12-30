import { bootResearchUi, initializeResearchUi, renderResearchUiMarkup } from "../../experiment-planner/web/src/research/app.js";
import { preparePlannerSurface } from "../../experiment-planner/web/src/research/planner-surface.js";
import { canonicalJson } from "../../experiment-planner/web/src/research/canonical.js";
import { readBrowserPlannerAssets } from "../../experiment-planner/web/src/research/planner-asset-browser-files.js";
import { plannerRecipeTransportText } from "../../experiment-planner/web/src/research/planner-recipe-transport.js";
import { RESEARCH_UI_EVENTS } from "../../experiment-planner/web/src/research/ui-contracts.js";
import sample from "./planner-recipe-locations-current-v1.canonical.json";

const checks = [], errors = [];
const check = (name, condition) => { if (!condition) throw Error(name); checks.push(name); };
const wait = (ms = 20) => new Promise(resolve => setTimeout(resolve, ms));
const until = async (predicate, label) => { for (let i = 0; i < 300; i++) { if (predicate()) return; await wait(); } throw Error(label); };
function testDirectory() {
  const children = new Map();
  function get(name, { create } = {}, make) {
    if (!children.has(name)) {
      if (!create) throw new DOMException("Missing test entry", "NotFoundError");
      children.set(name, make());
    }
    return children.get(name);
  }
  return {
    async getDirectoryHandle(name, options) { return get(name, options, testDirectory); },
    async getFileHandle(name, options) {
      return get(name, options, () => {
        let bytes = new Uint8Array();
        return { kind: "file", name,
          async getFile() { return new Blob([bytes]); },
          async createWritable() {
            let writing;
            return { async write(value) { writing = value.slice(); }, async close() { bytes = writing; } };
          },
        };
      });
    },
    async resolve(handle) { return children.get(handle.name) === handle ? [handle.name] : null; },
    values() { return children.values(); },
  };
}
addEventListener("error", event => errors.push(event.message));
addEventListener("unhandledrejection", event => errors.push(String(event.reason)));
let ui, root;
try {
  root = window.document.querySelector("main"); root.id = "research-app";
  root.dataset.researchSurface = "browser"; root.dataset.researchProgram = "planner";
  bootResearchUi(); ui = root.researchUi;
  const q = selector => root.querySelector(selector);
  await wait(150);
  check("fresh Planner has no loaded recipe or participant runtime controls", !ui.plannerRecipe && !ui.experimentPackage
    && !q("#start-experiment") && !q('[data-mode-panel="run"]'));
  const guard = { isCurrent: () => true };
  await ui.restoreStudyIdentity(sample.segments.P1.study, guard);
  await ui.restoreQuestionnaireRecipeContribution(sample.segments.P2, guard);
  // A native select and number field both emit input before change.
  q('[data-input-device="mouse"]').click();
  const mouse = q("#mouse-mode"), travel = q("#mouse-travel");
  const commitMouseEdit = (field, value) => {
    field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
  };
  check("new mouse uses relative motion", mouse.value === "relative" && !travel.disabled);
  commitMouseEdit(travel, "75");
  check("travel survives the input preview", travel.value === "75" && ui.inputBinding.mouseMotion?.fullScalePercent === 75);
  commitMouseEdit(mouse, "absolute");
  check("Absolute stays selected and clears mouse motion", mouse.value === "absolute" && travel.disabled
    && !Object.hasOwn(ui.inputBinding, "mouseMotion"));
  commitMouseEdit(mouse, "relative");
  check("switching back restores travel", !travel.disabled && ui.inputBinding.mouseMotion?.fullScalePercent === 75);
  const appearance = q("#feedback-tab-appearance"), advanced = q("#feedback-tab-advanced");
  advanced.click();
  check("Flubber opens Advanced settings", !q("#feedback-panel-advanced").hidden);
  await ui.restoreFeedbackContribution(sample.segments.P5, guard);
  check("restoring Affect Grid returns to Appearance and disables Advanced settings",
    advanced.disabled && appearance.tabIndex === 0 && !q("#feedback-panel-appearance").hidden);
  appearance.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
  check("keyboard navigation skips the disabled tab", q("#feedback-panel-advanced").hidden);
  ui.restorePlannerRecipePolicy(sample.policy, guard);
  ui.restorePlannerPresentationTarget(sample.presentationTarget, guard);
  const publish = app => app.dispatchEvent(new CustomEvent(RESEARCH_UI_EVENTS.stimuliCatalogued, { detail: {
    replace: true, items: sample.segments.P1.videoCatalogue.entries.map((entry, index) => ({
      stimulus: { stimulusId: `master-${index}`, title: entry.annotationId, source: {
        kind: "workspaceFile", relativePath: entry.sourceRelativePath, mimeType: "video/mp4",
        sha256: entry.sha256, byteLength: entry.byteLength, durationMs: entry.durationMs,
      } }, verified: true, displayGeometry: entry.geometry,
    })),
  } }));
  publish(root); await until(() => !ui.getWorkspaceContributionSnapshot().pending, "fresh P1 readiness");
  await ui.restoreStimulusVariantContent(sample.segments.P3, {
    savedWorkspaceContribution: sample.segments.P1,
    dependencies: { P1: ui.getWorkspaceContributionSnapshot() }, ...guard,
  });
  await ui.setStimulusOrderCatalogue(ui.getWorkspaceContributionSnapshot());
  await ui.restoreScreenLayoutContent(sample.segments.P4, {
    savedWorkspaceContribution: sample.segments.P1, savedFeedbackContribution: sample.segments.P5, ...guard,
  });
  ui.restoreXrLayoutSelection(sample.segments.P6, guard);
  const edit = (selector, value, type = "input") => {
    q(selector).value = value; q(selector).dispatchEvent(new Event(type, { bubbles: true }));
  };
  edit("#experiment-title", "Fresh assembled experiment");
  edit("#sampling-frequency", "111");
  const names = sample.segments.P1.videoCatalogue.entries.map(entry => entry.annotationId);
  const clipboard = new DataTransfer(); clipboard.setData("text/plain", `${names[0]}\tISI2\nISI1\t${names[1]}`);
  q('[data-order-row="0"][data-order-column="0"]').dispatchEvent(new ClipboardEvent("paste", { clipboardData: clipboard, bubbles: true, cancelable: true }));
  edit('[data-isi-id="ISI2"]', "625", "change");
  edit('[data-layout-field="referencePolicy"]', "maximum-oriented-dimensions", "change");
  edit('[data-layout-field="feedbackX"]', "55");
  q('[data-feedback-preview-mode="flubber"]').click();
  check("Flubber re-enables Advanced settings and exposes Base color",
    !advanced.disabled && q('label[for="color-idle"]').textContent === "Base color");
  edit("#color-idle-hex", "#123abc");
  q('[data-feedback-preview-mode="grid"]').click();
  check("selecting Affect Grid disables Advanced settings", advanced.disabled);
  edit("#color-cursor-hex", "#456def");
  edit("#preview-full-span-duration", "5500");
  await wait(150);
  const expectedFeedback = ui.getFeedbackContributionSnapshot().contribution;
  check("switching to Affect Grid preserves Base color", expectedFeedback.visual.colors.idle === "#123abc");
  const layoutDraft = ui.getScreenLayoutDraftDocument().draft;
  const confirm = async (section, app = root, controller = ui) => {
    const questionnaires = section === "questionnaires";
    const layer = questionnaires ? "review" : section;
    if (controller.openSection !== layer) controller.openSetupSection(layer);
    if (questionnaires) {
      app.querySelector("#review-questionnaires-open").click();
      check("questionnaires open from Review", app.querySelector("#review-questionnaires").open);
    }
    const button = app.querySelector(`[data-confirm-section="${section}"]`);
    check(`${section} footer exists and is enabled`, button && !button.disabled);
    button.click();
    await until(() => button.getAttribute("aria-busy") === "false", `${section} confirmation completion`);
    await wait(50);
    check(`${section} confirms exact current owner`, controller.reviewedSetupSections.includes(section));
    if (questionnaires) check("questionnaire confirmation returns to Review", !app.querySelector("#review-questionnaires").open && controller.openSection === "review");
    else check(`${section} circled check is visible`, !app.querySelector(`[data-section-review-check="${section}"]`).hidden);
  };
  const unlocked = () => [...root.querySelectorAll(".ledger-tab:enabled")].map(tab => tab.dataset.openSection);
  ui.openSetupSection("review");
  q("#setup-trigger-feedback").click();
  q("#setup-trigger-workspace").dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
  check("fresh project blocks direct, mouse and keyboard jumps", ui.openSection === "workspace"
    && unlocked().join() === "workspace");
  await confirm("workspace");
  check("Workspace confirmation opens Stimulus Presentation Order directly", ui.openSection === "stimuli");
  for (const section of ["stimuli", "layout"]) await confirm(section);
  check("Input Controls gates both remaining tabs", unlocked().join() === "workspace,stimuli,layout,input"
    && q("#package-generate").disabled && q('[data-planner-segment="input"]').textContent === "Input Controls");
  await confirm("input");
  check("confirming Input Controls opens Visual Feedback", ui.openSection === "feedback");
  await confirm("feedback");
  await confirm("questionnaires");
  ui.openSetupSection("input");
  edit("#preview-full-span-duration", "5600");
  edit("#preview-full-span-duration", "5500");
  check("editing Response revokes confirmation and locks final JSON again", q("#package-generate").disabled
    && !ui.reviewedSetupSections.includes("input") && q("#setup-trigger-feedback").disabled
    && q("#setup-trigger-review").disabled);
  check("Response timing edits preserve the Screen & Layout confirmation",
    ui.reviewedSetupSections.includes("layout") && !q("#setup-trigger-layout").disabled);
  ui.openSetupSection("review");
  check("cannot skip reconfirmation after returning", ui.openSection === "input");
  await confirm("input");
  await confirm("feedback");
  const expectedLayout = ui.getScreenLayoutContributionSnapshot().contribution;
  const expectedQuestionnaires = ui.getQuestionnaireRecipeContributionSnapshot().contribution;
  check("cycle reaches Review without a separate XR confirmation", ui.openSection === "review"
    && ui.getPlannerAcceptanceReview().entries.find(entry => entry.segment === "P6").status === "missing");
  ui.openSetupSection("workspace"); ui.openSetupSection("workspace");
  check("navigation keeps completed receipt", ui.reviewedSetupSections.includes("workspace")
    && q('[data-confirm-section="workspace"]').textContent === "Continue");
  q('[data-confirm-section="workspace"]').click();
  await wait(50);
  check("Continue leaves other confirmations intact", ui.openSection === "stimuli" && unlocked().length === 6);
  q("#setup-panel-stimuli [data-ledger-back]").click();
  check("Back reopens the previous layer", ui.openSection === "workspace");
  ui.openSetupSection("review");
  let destination;
  const readSaved = async () => {
    const { directory, id } = destination;
    for await (const handle of directory.values()) {
      if (handle.kind !== "file" || !handle.name.endsWith(".json")) continue;
      const bytes = new Uint8Array(await (await handle.getFile()).arrayBuffer());
      const response = await fetch(`/saved-file?id=${id}`, { method: "POST", body: bytes });
      if (!response.ok) throw Error("disk write");
      return readBrowserPlannerAssets(bytes, handle, directory, guard.isCurrent);
    }
    throw Error("The writer did not create an experiment manifest.");
  };
  let picks = 0;
  window.showDirectoryPicker = options => {
    picks++;
    check("save requests a writable experiment folder", options.mode === "readwrite");
    return fetch("/select-save-file", { method: "POST" }).then(async response => {
      if (!response.ok) throw Error("new disk destination");
      const directory = testDirectory();
      destination = { directory, id: (await response.json()).id };
      return directory;
    });
  };
  check("complete current design can save", !q("#package-generate").disabled);
  q("#package-generate").click();
  await until(() => q("#package-save-dialog").open, "prepared named-save dialog");
  check("dialog alone does not mark completion", picks === 0 && !ui.reviewedSetupSections.includes("review"));
  q("#package-save-choose").click(); check("picker opens in direct click", picks === 1);
  await until(() => ui.packageExportStatus.phase === "saved", "acknowledged final save");
  check("acknowledged save marks Review complete", ui.reviewedSetupSections.includes("review"));
  check("Review header reflects the acknowledged master, not legacy Run readiness", q('[data-section-summary="review"]').textContent === "Final JSON saved");
  const document = await readSaved();
  check("saved bytes are sole adopted document", document.canonicalSourceText === ui.plannerRecipeSourceText);
  check("fresh field edits and current Preview are fully saved", document.recipe.segments.P1.study.title === "Fresh assembled experiment"
    && document.recipe.policy.samplingFrequencyHz === 111 && canonicalJson(document.recipe.segments.P5) === canonicalJson(expectedFeedback));
  check("direct color and response controls change saved settings", document.recipe.segments.P5.visual.colors.idle === "#123abc"
    && document.recipe.segments.P5.response.fullSpanDurationMs === 5500);
  check("direct reference method and feedback position are saved", document.recipe.segments.P4.reference.source.policy === "maximum-oriented-dimensions"
    && Number(layoutDraft.feedbackX) === 55 && canonicalJson(document.recipe.segments.P4) === canonicalJson(expectedLayout));
  check("pasted order and edited named ISI survive compilation", document.recipe.segments.P3.variants[0].entries[0].referenceId === names[0]
    && document.recipe.segments.P3.isiDefinitions.find(item => item.isiId === "ISI2").durationMs === 625);
  check("all six complete segments are present", Object.keys(document.recipe.segments).join(",") === "P1,P2,P3,P4,P5,P6");
  check("Desktop Save records excluded XR", document.recipe.segments.P6.status === "excluded");
  const reopened = window.document.createElement("section");
  reopened.innerHTML = renderResearchUiMarkup("browser"); preparePlannerSurface(reopened);
  root.hidden = true; window.document.body.append(reopened);
  const other = initializeResearchUi(reopened, { surface: "browser" });
  await wait(100);
  check("fresh controller completes strict editable Open", await other.restorePlannerRecipe(plannerRecipeTransportText(document), guard));
  await wait(200);
  check("reopened source remains eligible after pending dependencies settle", other.canSaveUnchangedPlannerRecipe && other.getWorkspaceContributionSnapshot().pending);
  check("reopen restores the authored questionnaire contribution", canonicalJson(other.getQuestionnaireRecipeContributionSnapshot().contribution) === canonicalJson(expectedQuestionnaires));
  check("reopen restores the authored feedback contribution", canonicalJson(other.getFeedbackContributionSnapshot().contribution) === canonicalJson(expectedFeedback));
  check("reopen restores target and exact policy", other.getSelectedPlannerTarget() === document.recipe.presentationTarget
    && canonicalJson(other.getPlannerRecipePolicy()) === canonicalJson(document.recipe.policy));
  check("reopen preserves editable pending order/layout without invented confirmation", other.getStimulusOrderSnapshot().pending && other.getScreenLayoutContributionSnapshot().pending
    && !other.reviewedSetupSections.includes("workspace") && reopened.querySelector("[data-order-row]"));
  check("an unchanged copy is available from the first layer", !reopened.querySelector("#package-copy").hidden
    && reopened.querySelector("#setup-trigger-review").disabled);
  reopened.querySelector("#package-copy").click();
  await until(() => reopened.querySelector("#package-save-dialog").open, "unchanged copy save dialog");
  reopened.querySelector("#package-save-choose").click();
  await until(() => other.packageExportStatus.phase === "saved", "unchanged pending copy is acknowledged");
  check("copy is byte-identical", (await readSaved()).canonicalSourceText === document.canonicalSourceText);
  other.openSetupSection("workspace");
  const workspaceConfirm = reopened.querySelector('[data-confirm-section="workspace"]');
  workspaceConfirm.click();
  await until(() => workspaceConfirm.getAttribute("aria-busy") === "false", "confirmation without a project folder");
  check("confirmation without permission explains how to select the project folder",
    reopened.querySelector('[data-section-confirmation-status="workspace"]').textContent.includes("Select the project folder")
    && other.openSection === "workspace" && other.getWorkspaceContributionSnapshot().pending
    && other.canSaveUnchangedPlannerRecipe);
  publish(reopened); await until(() => !other.getWorkspaceContributionSnapshot().pending, "exact media rebind");
  await other.setStimulusOrderCatalogue(other.getWorkspaceContributionSnapshot());
  await wait(150);
  check("exact rebind preserves full authored P1", canonicalJson(other.getWorkspaceContributionSnapshot().contribution) === canonicalJson(document.recipe.segments.P1));
  await confirm("workspace", reopened, other);
  check("confirming the reopened unedited workspace opens the next layer and keeps unchanged copy",
    other.openSection === "stimuli" && other.canSaveUnchangedPlannerRecipe);
  const sampling = reopened.querySelector("#sampling-frequency");
  sampling.value = "112"; sampling.dispatchEvent(new Event("input", { bubbles: true }));
  sampling.value = "111"; sampling.dispatchEvent(new Event("input", { bubbles: true }));
  check("edit and revert requires current composition after rebind", !other.canSaveUnchangedPlannerRecipe);
  for (const section of ["stimuli", "layout", "input", "feedback", "questionnaires"]) await confirm(section, reopened, other);
  const reboundSave = other.savePlannerRecipe();
  await until(() => reopened.querySelector("#package-save-dialog").open, "rebound current compile dialog");
  reopened.querySelector("#package-save-choose").click();
  check("rebound current design saves through fresh capture", (await reboundSave).status === "saved");
  check("rebound compilation preserves exact complete source", (await readSaved()).canonicalSourceText === document.canonicalSourceText);
  reopened.querySelector("[data-layout-reset]").click();
  check("layout reset immediately revokes unchanged source eligibility", !other.canSaveUnchangedPlannerRecipe
    && other.getScreenLayoutDraftDocument().draft.referencePolicy === "largest-oriented-area");
  let resetSaveRejected = false;
  try { await other.savePlannerRecipe(); } catch { resetSaveRejected = true; }
  check("reset design cannot silently save the old master", resetSaveRejected && !reopened.querySelector("#package-save-dialog").open);
  await other.restorePlannerRecipe(plannerRecipeTransportText(document), guard);
  const resetColor = reopened.querySelector('[data-color-reset="cursor"]');
  check("Affect Grid cursor color can be reset", resetColor && !resetColor.disabled);
  resetColor.click();
  check("color reset immediately revokes unchanged source eligibility", !other.canSaveUnchangedPlannerRecipe);
  let colorSaveRejected = false;
  try { await other.savePlannerRecipe(); } catch { colorSaveRejected = true; }
  check("reset colors cannot silently save the old master", colorSaveRejected && !reopened.querySelector("#package-save-dialog").open);
  other.destroy();
  reopened.remove(); root.hidden = false;
  ui.openSetupSection("review"); await wait(150); q("#package-generate").scrollIntoView({ block: "end" });
  check("no application errors", errors.length === 0);
  window.document.querySelector("#receipt").textContent = JSON.stringify({ passed: true, checks, errors, savedSource: document.canonicalSourceText });
} catch (error) {
  window.document.querySelector("#receipt").textContent = JSON.stringify({ passed: false, checks, errors, error: String(error), stack: error.stack,
    announcer: root?.querySelector("#research-announcer")?.textContent, exportStatus: ui?.packageExportStatus,
    contributions: ui?.getPlannerAcceptanceReview() });
}
