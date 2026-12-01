# 📋 Demo 02: Plan

Turn the next Support improvement into a reviewed, testable plan before delegating any implementation.

**Guides:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md) · [Demo 01: Ask](01-DEMO-01-ASK.md) · **[Demo 02: Plan](02-DEMO-02-PLAN.md)** · [Demo 03: Build](03-DEMO-03-BUILD.md) · [Demo 04: Verify](04-DEMO-04-VERIFY.md)

| Learning stage | Slide | Demo | Section |
|---|---:|---:|---:|
| Plan | 23 | 22 minutes | 45 minutes |

**Learning objective:** Use Copilot to develop and critically review a structured implementation plan before changing multiple files.

**Expected deliverable:** A reviewed plan with scope, affected files, acceptance criteria, and verification steps.

> [!IMPORTANT]
> Demo 02 is planning only. Do not modify code; preserve the approved plan for Demo 03.

**Shared preparation and recovery:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md).

## 🧭 In this guide

- [Section run of show](#section-03--guide-context--plan)
- [Context and planning concepts](#prepare-the-class-context-and-planning-020-min)
- [Demo preparation and architecture](#demo-02--plan-the-next-improvement-slide-23-22-minutes)
- [Ask Copilot for a plan](#2-ask-copilot-for-a-plan-section-time-2533-min-8-minutes)
- [Review and improve the plan](#3-review-and-improve-the-plan-section-time-3338-min-5-minutes)
- [Finalize and preserve the plan](#4-finalize-and-carry-the-plan-forward-section-time-3842-min-4-minutes)
- [Checkpoint 02 and fallback](#checkpoint-02-and-transition-section-time-4245-min)

---

## Section 03 — Guide Context & Plan

**Slide 18 | 45 minutes total.** The progression is **Ask → Plan → Build → Verify**. The small case-insensitive search improvement from Section 02 needed focused supervision; the next feature crosses shared state and several UI surfaces, so learners will agree on a plan before asking for code.

| Section time | Slide | Activity |
|---|---:|---|
| 0–4 min | 18 | Introduce the planning objective and connect it to the search improvement. |
| 4–12 min | 19–20 | Discuss relevant context, source evidence, and avoiding irrelevant information. |
| 12–16 min | 21 | Explain a plan-first workflow and the human review point. |
| 16–20 min | 22 | Build a reusable task brief with the class. |
| 20–42 min | 23 | **Demo 02 — Plan the Next Improvement**: 22 minutes. |
| 42–45 min | — | Confirm Checkpoint 02 and transition to delegation. |

### Prepare the class: context and planning (0–20 min)

**Objective:** choose enough relevant context to produce a reviewable plan, without treating Copilot's first answer as authoritative.

**Say:** "Our search change was local. Changing case status affects a shared collection, the detail view, filters, and counts. We will first agree on what success means, then ask Copilot to propose how to get there."

**Show / do:** On Slides 19–20, contrast the relevant Support files with unrelated banking pages. On Slide 21, explain that a plan is a proposal, not permission to implement. On Slide 22, introduce **Goal + Code + Constraints + Definition of Done**.

**Copy-ready task template:** Fill the placeholders with the class; it is a brief, not an instruction to edit files.

```text
Goal: [what users should be able to do]
Code: [relevant files, data flow, and existing behavior]
Constraints: [what must be preserved or excluded]
Definition of Done: [observable behavior and verification]
Output: a reviewable implementation plan only; do not modify files.
```

**Participants:** suggest one item for each field and explain why it is relevant. **Expected:** a scoped brief that names the Support state and observable outcomes.

**Verify:** ask which parts of the brief are supported by the repository and which still need investigation. **Troubleshooting:** if the class proposes a database or redesign, return to the local-state constraint. **Optional screenshot:** the completed brief, if readable.

### Demo 02 — Plan the Next Improvement (Slide 23; 22 minutes)

**Learning objective:** use Copilot to develop and critically review a structured implementation plan before changing multiple files. **Deliverable:** a reviewed plan, with **no code modifications** during this demo.

**Instructor preparation:** Start in the delivery working copy from Section 02. In Support, clear the filters and confirm that both `refund` and `Refund` find `SUP-1039` after the earlier search improvement. If it is incomplete, identify that dependency and use a separately prepared checkpoint only if one exists; do not silently claim it was completed. Open the repository and the Copilot experience available to your participants. A planning or read-only mode is useful if available, but mode names and controls vary.

**Existing architecture, verified in the starter:** `src/App.jsx` owns `issues` as `const [issues] = useState(issueSeed)` and has no setter. `src/pages/SupportPage.jsx` receives the collection, filters the list, derives summaries, and selects a case; `IssueList.jsx` and `IssueCard.jsx` present it, while `IssueDetail.jsx` is read-only. `src/utils/issues.js` contains summary helpers; `src/utils/filters.js` contains search and filtering. The sidebar counts cases whose status is not `Resolved`, and the dashboard derives an active-case insight from the same collection. The status filter is **not** a status-editing control.

The starter does **not** contain `updateIssueStatus`. A pure `updateIssueStatus(issues, id, nextStatus)` helper in `src/utils/issues.js` is one possible future design, not a required design or existing function.

#### 1. Identify the change (section time 20–25 min; 5 minutes)

**Say:** "Let's define the outcome and the boundaries before we ask for a solution. What must change, and what must remain exactly as it is?"

**Show / do:** On the Support page, open a case and point out its displayed status; then show the shared state and the read-only detail component. Record the starting Git status and both unstaged and staged diffs so you can compare them after planning:

```bash
git status --short --branch
git diff --stat
git diff
git diff --cached
```

An uncommitted Demo 01 search change can legitimately appear here. Preserve it; investigate any unexpected changes rather than discarding them.

**Participants:** complete the task template. **Expected:** allow an existing case to change to `Open`, `In Progress`, or `Resolved`, affecting only that case while preserving all other fields and cases. The detail view, list, filters, Support summaries, navigation count, and earlier case-insensitive search must remain consistent and accessible.

**Verify:** the class explicitly excludes a backend, database, authentication, persistence after reload, extra state-management frameworks, real banking functionality, and unrelated redesign. **Troubleshooting:** if the scope expands, restate those exclusions and observable acceptance criteria. **Optional screenshot:** the scoped task brief.

#### 2. Ask Copilot for a plan (section time 25–33 min; 8 minutes)

**Say:** "Copilot can help us investigate and propose a plan, but we will compare that proposal with the actual code."

**Show / do:** Submit the prompt in the available Copilot chat or planning experience; watch that it investigates rather than editing. If it asks for permission to modify files or execute a command that changes them, stop or decline and clarify that this is planning only.

**Copy-ready prompt:**

```text
We've finished exploring the Mona Bank repository. I want to plan a new feature before writing code. Right now, users can view Support cases and their statuses but cannot change them. Help me plan a feature that allows users to update an existing case to Open, In Progress, or Resolved. Inspect the relevant source files and explain how this feature should fit into the current architecture. Create a structured implementation plan covering the files and components involved, implementation steps, acceptance criteria, important edge cases, and how we should test the result. Preserve existing search, filters, summaries, navigation counts, and unrelated case data. Use the existing React state structure without adding a backend or persistent storage. Clearly distinguish existing code from functionality that would need to be created. Do not modify files or implement code. This is planning only.
```

**Participants:** identify a cited path and find it in the repository. **Expected:** an ordered proposal tied to real files, explicit acceptance criteria, edge cases, and verification steps—not implemented code.

**Verify:** open at least one referenced file and compare the claim with its contents. **Troubleshooting:** if Copilot invents a file or helper, ask it to cite actual code and label new functionality as proposed. If the response is slow, use the fallback outline below rather than presenting it as Copilot output. **Optional screenshot:** the response showing implementation steps, Mona Bank paths, and acceptance criteria.

#### 3. Review and improve the plan (section time 33–38 min; 5 minutes)

**Say:** "A plan is still generated output. We own the requirements and need to find the assumptions before handing it to an agent."

**Show / do:** Ask the follow-up, then compare its response to the starter and the class's brief.

**Copy-ready prompt:**

```text
Review your proposed plan against the existing repository. Identify missing requirements, incorrect assumptions, unnecessary changes, dependencies, and important edge cases. Explain any adjustments you recommend before implementation. Do not modify code.
```

**Participants:** find one missing requirement, questionable assumption, or unnecessary change. **Expected:** the reviewed plan addresses:

- A React state update and callbacks from the state owner to an accessible, keyboard-operable status control in the detail view. A small pure function or equivalent testable logic is acceptable; do not require a particular helper.
- Only the selected ID changes; other cases and non-status fields remain intact. Existing arrays and objects must not be mutated inappropriately.
- The three allowed statuses are validated. Agree on and test the behavior for an unknown ID and an invalid status; do not silently assume one policy.
- Support summaries, list and status filters, the sidebar's non-`Resolved` count, and the dashboard's active-case insight derive consistently from updated shared state. Moving `Open` to `In Progress` does not change the active count; moving either to `Resolved` does.
- The earlier case-insensitive search remains correct. If an updated case no longer matches the active status filter, it leaves the filtered list; decide explicitly what should happen to an already open detail view. The starter currently selects the detail from the full collection, not the filtered list.
- Focused tests and manual UI checks cover acceptance criteria and regressions. Local state resets on reload.

**Verify:** trace a proposed callback from the detail view back to `App.jsx`, and ask which requirement proves unrelated data is preserved. **Troubleshooting:** remove unnecessary dependencies, backend or persistence proposals, and unrelated refactoring; add omitted acceptance criteria before approval. **Optional screenshot:** a focused, legible portion of the review.

#### 4. Finalize and carry the plan forward (section time 38–42 min; 4 minutes)

**Say:** "The next agent needs the plan we actually reviewed, not a new feature description or an assumed memory of this chat."

**Show / do:** Request the checklist, inspect it against the agreed decisions, and approve or correct it with the class.

**Copy-ready prompt:**

```text
Summarize our reviewed plan as an ordered implementation checklist. Include the affected files, intended behavior, acceptance criteria, and verification steps. Make it clear enough for an implementation agent to follow in the next demonstration. Do not implement anything.
```

**Participants:** check that the final checklist retains the agreed constraints and edge-case decisions. **Expected:** one approved, ordered plan with affected files, acceptance criteria, and verification steps.

**Verify:** copy the **exact approved plan** into a durable note outside the starter repository, or another participant-controlled location, and keep it available for Demo 03. If a new Copilot session is needed, paste the complete approved plan into that session before the implementation prompt. A Git tag records a commit, not an uncommitted plan or other working-tree changes.

**Troubleshooting:** if the checklist dropped a decision, correct it before approving and copying it. For a legible Slide 23 screenshot, use this optional prompt to create a display summary; retain the full approved plan as the handoff:

```text
Summarize the approved plan for display, keeping its requirements, exclusions, file paths, decisions, acceptance criteria, and verification steps unchanged. Do not modify files.
```

**Optional screenshot:** capture the compact summary only if the paths, steps, and acceptance criteria remain readable; do not imply that it replaces the full plan.

### Checkpoint 02 and transition (section time 42–45 min)

**Objective / expected:** a reviewed implementation plan with scope, affected files, acceptance criteria, and verification steps; **no code changed during Demo 02**.

**Say:** "We have a plan we can review and hand off. Building is the next stage, and we will still supervise the result."

**Show / do:** Re-run `git status --short --branch`, `git diff`, and `git diff --cached`; compare with the recorded starting state, including untracked files. Confirm the full plan is accessible. **Participants:** name one acceptance criterion and one exclusion.

**Verify / recovery:** if the working tree changed unexpectedly, inspect the diff and preserve the learner's work; do not blindly revert it. Resolve the unintended change with its owner or use a separate known starting copy. **Optional screenshot:** the approved plan, not an assumed implementation.

**Fallback plan outline — instructor-authored, not a validated Copilot response:** identify `App.jsx` as the shared-state owner; inspect `SupportPage.jsx` and the detail/list components; plan a callback and accessible status control; consider a testable update helper or equivalent; preserve case data, search, filters, and derived counts; decide invalid-ID/status and filtered-detail behavior; verify with focused tests and a manual UI workflow. Use this outline only to keep the discussion moving, review it with learners, and save the resulting approved plan for Demo 03.

**Rehearsal:** **TBD — DEMO VALIDATION REQUIRED** for Copilot output, timing, screenshot readability, and the handoff in the delivery environment.

---

**Previous:** [Demo 01: Ask](01-DEMO-01-ASK.md) · **Next:** [Demo 03: Build](03-DEMO-03-BUILD.md)
