# Agent route

See [Project folders for Ledger studies](PROJECT.md#project-folders-for-ledger-studies) for the agreed input and output contract.


**Standing forward compatibility rule.** Ledger authors the settings once.
The same exported JSON and assets must work in **both Experiment Runner and
VLC+**. For every change affecting a setting, default, asset or its meaning,
apply the [two-runner gate](VERIFICATION.md#two-runner-gate), even if the
schema version stays the same.

This repository owns **Experiment Planner Ledger**, a separate Planner application.
Its sibling is [experiment-planner-classic](https://github.com/GeorgeFejer91/experiment-planner-classic). Both have the same authoring goals;
the selected interface differs. Current source lives here, not in the sibling.

Read `PROJECT.md` for scope/current task state and `SKILLS.md` for required routes.
Direct instructions outrank repository guidance. Git and fresh checks establish
actual state; historical receipts establish only their original tested scope.

| Task | Read next |
| --- | --- |
| Goal, architecture, resume/handoff | [PROJECT.md](PROJECT.md) |
| Skill choice | [SKILLS.md](SKILLS.md) |
| Routine Git, file, packaging, and launch work | [SAIA task routing](SKILLS.md#saia-task-routing) |
| Build, test, qualification | [VERIFICATION.md](VERIFICATION.md) |
| Complete a major product edit | [Required Windows installation and launch](VERIFICATION.md#laptop-installation-after-major-edits) |
| Git/publication and session loop | [WORKFLOW.md](WORKFLOW.md) |
| Product decisions and sibling relationship | [DECISIONS.md](DECISIONS.md) |
| UI layout or text | [UI contract](../docs/ui-layout.md) |
| Authoring commands and CLI | [CLI](../docs/planner-cli.md), [command API](../docs/planner-authoring-command-api-v1.md) |
| Save/Open and recipe generations | [compatibility](../docs/compatibility.md), relevant `docs/planner-*.md` |
| Questionnaires and licensing | [provenance](../docs/research-provenance.md), [assets](../docs/planner-questionnaire-assets.md) |

Product code, contracts, shipped assets and deliverables stay outside `for-ai/`.
Keep this folder concise. Do not restore the monorepo's historical status ledgers.
