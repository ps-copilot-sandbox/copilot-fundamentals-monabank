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
- [Prepare the handoff](#f-prepare-the-handoff-section-time-5355-min-2-minutes)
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

**Objective:** Distinguish conversational advice from an agent that can inspect files, make changes, and run commands.

**Say:** "Delegation changes who does the typing, not who owns the result. An agent can investigate, edit, run checks, encounter errors, and propose broader changes; we supervise its actions and decide what to accept."

**Show / Do:** Use Slides 25–29 to discuss the available agent experience, scope, commands, and permissions in your environment. Describe where activity and proposed changes appear; do not assume every action produces a separate approval dialog.

#### Set the agent's boundaries

**Purpose:** Model the scope and reporting expectations to give an agent before delegating work.

**💬 Copy-ready Copilot prompt**

```text
Follow the approved plan; ask before material work outside its scope. Explain significant edits and commands.
```

**Learner participation:** Identify an allowed action and an action that needs human attention.

**Expected result:** Learners can explain why a new dependency, broader access, or unrelated refactoring merits scrutiny.

**Verification:** Ask who decides whether the result meets the plan.

**Troubleshooting:** If permissions or controls differ from the slides, use the actual environment and explain the difference.

### Demo 03 — Implement the Reviewed Plan (Slide 30; 30 minutes)

**Learning objective:** Delegate the exact reviewed status-editing plan while supervising agent activity and retaining responsibility for the result.

**Deliverable:** An initial working implementation and human review, not a claim of complete verification.

#### A. Prepare a recoverable working copy (section time 25–30 min; 5 minutes)

**Say:** "Before giving an agent permission to change files, we need to know where we are and how to preserve the work already done."

**Show / Do:** In the delivery copy, inspect:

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

**Learner participation:** Check their branch/copy, plan, and search improvement.

**Expected result:** A known starting point and a recoverable copy of the exact current work.

**Verification / recovery:** Review changes with their owner. With appropriate permission, a local commit and verified tag such as `demo-01` can capture the reviewed search fix; alternatively preserve a separate backup that includes uncommitted files. A tag on `HEAD` alone does not capture uncommitted changes. Follow [Checkpoints and restoring](00-BEFORE-THE-WORKSHOP.md#checkpoints-and-restoring); do not reset or overwrite a learner's work. A ZIP has no Git history: confirm the extracted folder manually and keep a separate backup instead of relying on these Git commands. If the fix, plan, or running app is missing, pause and use a prepared separate copy only if it actually exists.

#### B. Delegate the approved plan (section time 30–34 min; 4 minutes)

**Say:** "Here is the plan we approved. The agent may make the planned changes and run initial checks, but it should ask before expanding the work."

**Show / Do:** Use the Copilot agent experience available in your environment; no particular model version or permission interface is required. If this is a new session, first paste the **entire exact approved Demo 02 plan** into it and establish that it is the plan to follow. Then submit this prompt unchanged.

##### Implement the approved plan

**Purpose:** Give the agent the exact approved plan, its scope, and the reporting you expect while it works.

**💬 Copy-ready Copilot prompt**

```text
Implement the reviewed Mona Bank support-case status-editing plan from our previous exercise. Follow the approved plan and inspect the current repository before making changes. Users should be able to update an existing support case to Open, In Progress, or Resolved from the case detail view. Use the existing React state and component structure, update only the selected case, and preserve unrelated cases and other case information. Ensure that the Support list, filters, summaries, and open-case navigation count reflect the updated state. Preserve our earlier case-insensitive search improvement. Do not add a backend, persistence, unnecessary dependencies, or unrelated refactoring. You may implement the approved changes and run appropriate initial checks. As you work, explain the significant files you modify, commands you execute, and any issues that require my attention. Ask before making material changes outside the approved scope.
```

**Learner participation:** Locate the approved plan and identify the agent's allowed scope.

**Expected result:** The agent begins inspecting the actual repository and implementing that plan, rather than inventing another feature.

**Verification:** Confirm that the session can see the full plan and that the request includes the prior search improvement.

**Troubleshooting:** If the plan was lost or summarized incorrectly, stop and supply the approved text; do not substitute a new plan.

#### C. Supervise the agent (section time 34–42 min; 8 minutes)

**Say:** "Watch the decisions as well as the final answer. A successful command or plausible-looking change is evidence to inspect, not automatic approval."

**Show / Do:** Follow the available activity view or messages. Watch modified files, commands, dependency changes, requests for broader access, failures, and whether the agent stays within the plan. When useful, inspect progress without changing files:

```bash
git status --short
git diff --stat
git diff -- package.json package-lock.json
```

Also inspect staged or previously committed changes where applicable; a working-tree diff alone may not include them. Permission prompts and the ability to interrupt vary by environment.

**Learner participation:** Predict which file should own the shared update and identify one action they would question.

**Expected result:** Planned, explainable edits and initial checks, with any failure or proposed scope expansion made visible.

**Verification:** Compare the changed paths and commands with the approved plan; review any new dependency or network access before allowing it.

**Troubleshooting:** Pause or decline an unsafe or out-of-scope action using the available controls; ask for an explanation rather than approving blindly.

#### D. Correct course if needed (section time 42–47 min; 5 minutes)

**Say:** "When something drifts, we can **Stop → Narrow Scope → Clarify Intent → Verify**. We do not need to manufacture a failure to practice the habit."

**Show / Do:** Use the appropriate prompt only if there is an actual issue; otherwise have learners compare progress with the plan. Stop pending unsafe actions first.

##### Pause and compare with the plan

**Purpose:** Stop the agent and identify anything outside the agreed scope before it continues.

**💬 Copy-ready Copilot prompt**

```text
Pause. Compare the current changes with our approved status-editing plan. Identify anything outside the agreed scope and explain what should be corrected before continuing. Do not perform additional unrelated changes.
```

##### Narrow the scope

**Purpose:** Refocus the agent on the status update and its direct dependencies, and ask for the smallest correction.

**💬 Copy-ready Copilot prompt**

```text
Focus only on the support-case status update and its direct dependencies. Preserve the existing architecture and avoid new libraries or unrelated refactoring. Explain the smallest correction needed.
```

##### Check against the acceptance criteria

**Purpose:** Identify remaining gaps and address only what the planned feature needs.

**💬 Copy-ready Copilot prompt**

```text
Review the current implementation against our approved acceptance criteria. Identify any remaining gaps and address only the issues necessary to complete the planned feature.
```

**Learner participation:** Describe which part of the correction sequence applies.

**Expected result:** A specific explanation and the smallest necessary correction, or an explicit statement that no correction was needed.

**Verification:** Inspect the resulting diff and rerun affected checks after any correction.

**Troubleshooting:** Preserve unexpected edits before deciding with their owner what to keep; if recovery would overwrite work, use a separate verified checkpoint or copy instead.

#### E. Review the initial implementation (section time 47–53 min; 6 minutes)

**Say:** "Let's follow one status change from the control to shared state and then look at what else changes. A working-looking screen is only our first check."

**Show / Do:** Open Support, select a case, and use the new control if it exists. Inspect the detail component, callback path, state update, and the changed files:

```bash
git status --short
git diff --stat
git diff
git diff --cached
```

If work was committed after the known checkpoint, also compare that checkpoint with `HEAD`. `git status` lists untracked files, but the diffs do not show their contents; open each relevant untracked file in the editor. Check that the control offers `Open`, `In Progress`, and `Resolved`, has an understandable label, and can be operated with the keyboard.

**Learner participation:** Identify the selected case, the shared-state owner, and one expected list, filter, or summary change.

**Expected result:** The selected case changes, unrelated cases and fields are preserved, and derived displays appear consistent.

##### Inspect It: which files changed, and why?

**Purpose:** After the browser check and diff commands, guide a read-only walkthrough that compares the actual changes with the approved plan.

**💬 Copy-ready Copilot prompt**

```text
Let's inspect the implementation you just completed.

Review the actual changed files and compare them against our approved Demo 02 plan.

For each significant file, explain:
1. What changed and why.
2. How the change contributes to support-case status editing.
3. How data flows from the status control through React state to the updated Support list and Dashboard counts.
4. Whether any changes fall outside our approved scope.

Confirm that the earlier case-insensitive search improvement is preserved.

Identify anything that still needs verification.

Keep your explanation concise and beginner-friendly. Reference actual files and functions rather than making assumptions.

Do not modify any files. This is a read-only code review.
```

**Say:** "Reviewing AI-generated changes is part of responsible delegation. Copilot's explanation tells us where to look; the source code and diff are the evidence."

**Show / Do:** Check the response against the actual source and diffs, using the Copilot App's available change-review interface or the Git commands above. Do not present Copilot's explanation as proof without checking the source.

**Verification:** Trace the selected ID and check that arrays or cases are not mutated inappropriately; compare changes to the approved plan. If the chosen filter no longer matches, the case should leave that list; inspect the plan's decision about the open detail view.

**Troubleshooting:** If the update targets the wrong case or the UI breaks, stop and use the course-correction prompts; do not announce success.

#### F. Prepare the handoff (section time 53–55 min; 2 minutes)

**Say:** "We have an initial implementation to inspect more rigorously. What might still fail even if this one click worked?"

**Show / Do:** Record an observed gap or verification question alongside the approved plan.

**Learner participation:** Name an edge case or regression risk.

**Expected result:** A specific question for Demo 04, such as an unknown ID, filtering, or keyboard access.

##### Optional — Question It: what remains uncertain?

**Purpose:** After the initial browser check and code inspection, separate what is known from what still needs evidence in a short review learners can read at a glance. Use it within the existing handoff time; it identifies remaining uncertainty and does not complete verification.

**💬 Copy-ready Copilot prompt**

```text
Let's critically evaluate the Mona Bank status-editing implementation before moving into formal verification.

Create a concise, professional engineering review titled **"Mona Bank — What Remains Uncertain?"**

Structure your response into three sections:

**✅ What We Know**
Summarize the implementation checks supported by actual evidence from this session. Distinguish automated results from manual browser checks.

**❓ Three Questions We Still Need to Answer**
Identify the three highest-priority unverified behaviors or potential regressions. For each, provide:
- A short, descriptive heading.
- One sentence explaining the uncertainty.
- One specific way to verify it.

**➡️ Next: Demo 04 — Verify**
End with one sentence explaining why successful implementation does not automatically mean the feature is fully verified.

Keep the entire response under 160 words. Use clean GitHub-flavored Markdown, short sections, numbered items, and restrained emojis. Make it easy to read at a glance when shared on screen.

Base your assessment on the actual implementation and observed evidence. Do not invent test results or claim unperformed checks passed.

Do not modify any files. This is a read-only evaluation.
```

Preserve the unresolved questions for Demo 04. If evidence is insufficient, label the uncertainty rather than manufacturing success.

**Verification / recovery:** If the feature is not working, mark the checkpoint incomplete and preserve the actual state; a separately prepared fallback may be shown only if it exists and is identified as such.

### Checkpoint 03 — Ready for Verification (Slide 31; section time 55–60 min)

**Objective / expected:** An **initial working implementation that has been inspected and is ready for thorough verification**.

**Say:** "Show me the change and the code behind it; then tell me what still needs deeper evidence."

**Show / Do:** Demonstrate the status control in the browser and inspect the relevant diff using the commands above.

**Learner participation:** Identify one remaining test, accessibility check, or regression risk.

**Verification / recovery:** If the control, state flow, or diff cannot be inspected, report the checkpoint as incomplete. A known-good implementation checkpoint is an optional instructor fallback only after it has actually been created and verified; keep it separate from the public starter.

### Pair review and transition (section time 60–70 min)

**Objective:** Give participants time to compare their own implementation with the approved plan and prepare for verification.

**Say:** "Pair up: explain one change you can trace, and one thing you have not yet proven."

**Show / Do:** Display the approved plan beside the diff; participants use `git status --short` and `git diff` in their own copies, including staged/committed changes as appropriate.

**Expected result:** Each pair records an unresolved question rather than treating initial checks as final proof.

**Verification / recovery:** Help participants who are behind pair with someone progressing; preserve their work and clearly distinguish a fallback copy from their own. If time is short, carry incomplete items into Demo 04 rather than skipping verification.

> [!TIP]
> **Key takeaway for learners:** delegating to an agent does not delegate responsibility. Supervise its actions, inspect what changed, and carry open questions into verification rather than declaring the work finished.

---

**Previous:** [Demo 02: Plan](02-DEMO-02-PLAN.md) · **Next:** [Demo 04: Verify](04-DEMO-04-VERIFY.md)
