# 🛠️ Demo 03: Build

Delegate the exact reviewed plan, supervise the agent, and inspect the initial implementation.

**Guides:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md) · [Demo 01: Ask](01-DEMO-01-ASK.md) · [Demo 02: Plan](02-DEMO-02-PLAN.md) · **[Demo 03: Build](03-DEMO-03-BUILD.md)** · [Demo 04: Verify](04-DEMO-04-VERIFY.md)

| Learning stage | Slides | Demo | Section |
|---|---|---:|---:|
| Build | 30; checkpoint 31 | 30 minutes | 70 minutes |

**Learning objective:** Delegate the exact reviewed status-editing plan while supervising agent activity and retaining responsibility for the result.

**Expected deliverable:** An initial working implementation and human review, ready for thorough verification.

> [!WARNING]
> Do not push the completed implementation to the public starter repository's `main` branch.

**Shared preparation and recovery:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md).

## 🧭 In this guide

- [Section run of show](#section-04--delegate--build)
- [Agent boundaries and permissions](#prepare-the-class-agent-boundaries-025-min)
- [Prepare a recoverable working copy](#a-prepare-a-recoverable-working-copy-section-time-2530-min-5-minutes)
- [Delegate the approved plan](#b-delegate-the-approved-plan-section-time-3034-min-4-minutes)
- [Supervise the agent](#c-supervise-the-agent-section-time-3442-min-8-minutes)
- [Course correction prompts](#d-correct-course-if-needed-section-time-4247-min-5-minutes)
- [Review the initial implementation](#e-review-the-initial-implementation-section-time-4753-min-6-minutes)
- [Checkpoint 03](#checkpoint-03--ready-for-verification-slide-31-section-time-5560-min)
- [Pair review and transition](#pair-review-and-transition-section-time-6070-min)

---

## Section 04 — Delegate & Build

**Slide 24 | 70 minutes total.** Implement the same reviewed plan, supervise the agent, and leave the result ready—not declared fully verified—for the next section.

| Section time | Slide | Activity |
|---|---:|---|
| 0–4 min | 24 | Introduce delegation and the implementation objective. |
| 4–20 min | 25–29 | Discuss agent activity, autonomy, permissions, and supervision. |
| 20–25 min | 25–29 | Learners identify boundaries and prepare the plan handoff. |
| 25–55 min | 30 | **Demo 03 — Implement the Reviewed Plan**: 30 minutes. |
| 55–60 min | 31 | Checkpoint 03: inspect the initial result. |
| 60–70 min | 31 | Pair review, unresolved questions, and transition to verification. |

### Prepare the class: agent boundaries (0–25 min)

**Objective:** distinguish conversational advice from an agent that can inspect files, make changes, and run commands.

**Say:** "Delegation changes who does the typing, not who owns the result. An agent can investigate, edit, run checks, encounter errors, and propose broader changes; we supervise its actions and decide what to accept."

**Show / do:** Use Slides 25–29 to discuss the available agent experience, scope, commands, and permissions in your environment. Describe where activity and proposed changes appear; do not assume every action produces a separate approval dialog.

**Copy-ready boundary:** "Follow the approved plan; ask before material work outside its scope. Explain significant edits and commands." **Participants:** identify an allowed action and an action that needs human attention. **Expected:** learners can explain why a new dependency, broader access, or unrelated refactoring merits scrutiny.

**Verify:** ask who decides whether the result meets the plan. **Troubleshooting:** if permissions or controls differ from the slides, use the actual environment and explain the difference. **Optional screenshot:** an informative permissions or activity view with sensitive information hidden.

### Demo 03 — Implement the Reviewed Plan (Slide 30; 30 minutes)

**Learning objective:** delegate the exact reviewed status-editing plan while supervising agent activity and retaining responsibility for the result. **Deliverable:** an initial working implementation and human review, not a claim of complete verification.

#### A. Prepare a recoverable working copy (section time 25–30 min; 5 minutes)

**Say:** "Before giving an agent permission to change files, we need to know where we are and how to preserve the work already done."

**Show / do:** In the delivery copy, inspect:

```bash
pwd
git rev-parse --show-toplevel
git status --short --branch
git remote -v
git log -1 --oneline
git diff
git diff --cached
```

Confirm this is the intended Mona Bank repository and a separate delivery branch or safe working copy, not a shared production workspace. Confirm the full approved plan is accessible, both `refund` and `Refund` still find `SUP-1039`, and the application runs at the URL printed by `npm run dev`. Never push the completed implementation to the public starter repository's `main` branch.

**Participants:** check their branch/copy, plan, and search improvement. **Expected:** a known starting point and a recoverable copy of the exact current work.

**Verify / recovery:** review changes with their owner. With appropriate permission, a local commit and verified tag such as `demo-01` can capture the reviewed search fix; alternatively preserve a separate backup that includes uncommitted files. A tag on `HEAD` alone does not capture uncommitted changes. Follow [Checkpoints and restoring](00-BEFORE-THE-WORKSHOP.md#checkpoints-and-restoring); do not reset or overwrite a learner's work. A ZIP has no Git history: confirm the extracted folder manually and keep a separate backup instead of relying on these Git commands. If the fix, plan, or running app is missing, pause and use a prepared separate copy only if it actually exists. **Optional screenshot:** a cleanly identified branch and reviewed starting diff, with personal paths hidden.

#### B. Delegate the approved plan (section time 30–34 min; 4 minutes)

**Say:** "Here is the plan we approved. The agent may make the planned changes and run initial checks, but it should ask before expanding the work."

**Show / do:** Use the Copilot agent experience available in your environment; no particular model version or permission interface is required. If this is a new session, first paste the **entire exact approved Demo 02 plan** into it and establish that it is the plan to follow. Then submit this prompt unchanged:

```text
Implement the reviewed Mona Bank support-case status-editing plan from our previous exercise. Follow the approved plan and inspect the current repository before making changes. Users should be able to update an existing support case to Open, In Progress, or Resolved from the case detail view. Use the existing React state and component structure, update only the selected case, and preserve unrelated cases and other case information. Ensure that the Support list, filters, summaries, and open-case navigation count reflect the updated state. Preserve our earlier case-insensitive search improvement. Do not add a backend, persistence, unnecessary dependencies, or unrelated refactoring. You may implement the approved changes and run appropriate initial checks. As you work, explain the significant files you modify, commands you execute, and any issues that require my attention. Ask before making material changes outside the approved scope.
```

**Participants:** locate the approved plan and identify the agent's allowed scope. **Expected:** the agent begins inspecting the actual repository and implementing that plan, rather than inventing another feature.

**Verify:** confirm that the session can see the full plan and that the request includes the prior search improvement. **Troubleshooting:** if the plan was lost or summarized incorrectly, stop and supply the approved text; do not substitute a new plan. **Optional screenshot:** the handoff and a legible beginning of agent activity.

#### C. Supervise the agent (section time 34–42 min; 8 minutes)

**Say:** "Watch the decisions as well as the final answer. A successful command or plausible-looking change is evidence to inspect, not automatic approval."

**Show / do:** Follow the available activity view or messages. Watch modified files, commands, dependency changes, requests for broader access, failures, and whether the agent stays within the plan. When useful, inspect progress without changing files:

```bash
git status --short
git diff --stat
git diff -- package.json package-lock.json
```

Also inspect staged or previously committed changes where applicable; a working-tree diff alone may not include them. Permission prompts and the ability to interrupt vary by environment.

**Participants:** predict which file should own the shared update and identify one action they would question. **Expected:** planned, explainable edits and initial checks, with any failure or proposed scope expansion made visible.

**Verify:** compare the changed paths and commands with the approved plan; review any new dependency or network access before allowing it. **Troubleshooting:** pause or decline an unsafe or out-of-scope action using the available controls; ask for an explanation rather than approving blindly. **Optional screenshot:** a readable activity summary or relevant code diff, not a wall of terminal output.

#### D. Correct course if needed (section time 42–47 min; 5 minutes)

**Say:** "When something drifts, we can **Stop → Narrow Scope → Clarify Intent → Verify**. We do not need to manufacture a failure to practice the habit."

**Show / do:** Use the appropriate prompt only if there is an actual issue; otherwise have learners compare progress with the plan. Stop pending unsafe actions first.

**Copy-ready prompts:**

```text
Pause. Compare the current changes with our approved status-editing plan. Identify anything outside the agreed scope and explain what should be corrected before continuing. Do not perform additional unrelated changes.
```

```text
Focus only on the support-case status update and its direct dependencies. Preserve the existing architecture and avoid new libraries or unrelated refactoring. Explain the smallest correction needed.
```

```text
Review the current implementation against our approved acceptance criteria. Identify any remaining gaps and address only the issues necessary to complete the planned feature.
```

**Participants:** describe which part of the correction sequence applies. **Expected:** a specific explanation and the smallest necessary correction, or an explicit statement that no correction was needed.

**Verify:** inspect the resulting diff and rerun affected checks after any correction. **Troubleshooting:** preserve unexpected edits before deciding with their owner what to keep; if recovery would overwrite work, use a separate verified checkpoint or copy instead. **Optional screenshot:** an actual, concise correction conversation, if one occurred.

#### E. Review the initial implementation (section time 47–53 min; 6 minutes)

**Say:** "Let's follow one status change from the control to shared state and then look at what else changes. A working-looking screen is only our first check."

**Show / do:** Open Support, select a case, and use the new control if it exists. Inspect the detail component, callback path, state update, and the changed files:

```bash
git status --short
git diff --stat
git diff
git diff --cached
```

If work was committed after the known checkpoint, also compare that checkpoint with `HEAD`. `git status` lists untracked files, but the diffs do not show their contents; open each relevant untracked file in the editor. Check that the control offers `Open`, `In Progress`, and `Resolved`, has an understandable label, and can be operated with the keyboard.

**Participants:** identify the selected case, the shared-state owner, and one expected list, filter, or summary change. **Expected:** the selected case changes, unrelated cases and fields are preserved, and derived displays appear consistent.

**Verify:** trace the selected ID and check that arrays or cases are not mutated inappropriately; compare changes to the approved plan. If the chosen filter no longer matches, the case should leave that list; inspect the plan's decision about the open detail view. **Troubleshooting:** if the update targets the wrong case or the UI breaks, stop and use the course-correction prompts; do not announce success. **Optional screenshot:** the labeled status control or a focused reviewed diff.

#### F. Prepare the handoff (section time 53–55 min; 2 minutes)

**Say:** "We have an initial implementation to inspect more rigorously. What might still fail even if this one click worked?"

**Show / do:** Record an observed gap or verification question alongside the approved plan. **Participants:** name an edge case or regression risk. **Expected:** a specific question for Demo 04, such as an unknown ID, filtering, or keyboard access.

**Verify / recovery:** if the feature is not working, mark the checkpoint incomplete and preserve the actual state; a separately rehearsed fallback may be shown only if one was prepared and identified as such. **Optional screenshot:** a legible control or diff, with no unsupported success claim.

### Checkpoint 03 — Ready for Verification (Slide 31; section time 55–60 min)

**Objective / expected:** an **initial working implementation that has been inspected and is ready for thorough verification**.

**Say:** "Show me the change and the code behind it; then tell me what still needs deeper evidence."

**Show / do:** Demonstrate the status control in the browser and inspect the relevant diff using the commands above. **Participants:** identify one remaining test, accessibility check, or regression risk.

**Verify / recovery:** if the control, state flow, or diff cannot be inspected, report the checkpoint as incomplete. A known-good implementation checkpoint is an optional instructor fallback only after it has actually been created and rehearsed; keep it separate from the public starter. **Optional screenshot:** choose either agent activity or a reviewed diff, plus the status control if each is legible.

### Pair review and transition (section time 60–70 min)

**Objective:** give participants time to compare their own implementation with the approved plan and prepare for verification.

**Say:** "Pair up: explain one change you can trace, and one thing you have not yet proven."

**Show / do:** Display the approved plan beside the diff; participants use `git status --short` and `git diff` in their own copies, including staged/committed changes as appropriate. **Expected:** each pair records an unresolved question rather than treating initial checks as final proof.

**Verify / recovery:** help participants who are behind pair with someone progressing; preserve their work and clearly distinguish a fallback copy from their own. If time is short, carry incomplete items into Demo 04 rather than skipping verification. **Optional screenshot:** the plan and a focused diff, if readable.

**Rehearsal:** **TBD — DEMO VALIDATION REQUIRED** for agent behavior, permissions, timings, the implementation, screenshots, and any separately prepared fallback checkpoint.

---

**Previous:** [Demo 02: Plan](02-DEMO-02-PLAN.md) · **Next:** [Demo 04: Verify](04-DEMO-04-VERIFY.md)
