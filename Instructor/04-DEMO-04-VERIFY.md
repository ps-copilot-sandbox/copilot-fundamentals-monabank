# ✅ Demo 04: Verify

Review the same implementation, test its behavior, and prepare an honest take-home handoff.

**Guides:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md) · [Demo 01: Ask](01-DEMO-01-ASK.md) · [Demo 02: Plan](02-DEMO-02-PLAN.md) · [Demo 03: Build](03-DEMO-03-BUILD.md) · **[Demo 04: Verify](04-DEMO-04-VERIFY.md)**

| Learning stage | Slides | Demo | Section |
|---|---|---:|---:|
| Verify | 35; checkpoint 36 | 20 minutes | 35 minutes |

**Learning objective:** Inspect and test the Demo 03 implementation against the approved plan, check regressions and limitations, and prepare an honest take-home handoff.

**Expected deliverable:** Verified behavior where evidence exists, focused tests and documentation, with unresolved issues clearly recorded.

> [!NOTE]
> Report only observed results. The planned status changes use local UI state and should not persist after reload; verify that behavior.

**Shared preparation and recovery:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md).

## 🧭 In this guide

- [Section run of show](#section-05--verify--take-home)
- [Evidence and risk](#prepare-the-class-evidence-and-risk-08-min)
- [Review against the plan](#a-review-the-implementation-against-the-plan-section-time-811-min-3-minutes)
- [Review and improve test coverage](#b-review-and-improve-test-coverage-section-time-1115-min-4-minutes)
- [Run automated checks](#c-run-automated-checks-section-time-1518-min-3-minutes)
- [Verify the user workflow](#d-verify-the-user-workflow-section-time-1824-min-6-minutes)
- [Document and package the result](#e-document-and-package-the-result-section-time-2428-min-4-minutes)
- [Optional: summarize the verification results](#optional-summarize-the-verification-results-slide-35)
- [Checkpoint 04](#checkpoint-04--take-home-artifact-slide-36-section-time-2835-min)
- [Optional: present the take-home artifact](#optional-present-the-take-home-artifact-slide-36)

---

## Section 05 — Verify & Take Home

**Slide 32 | 35 minutes total.** Review, test, and document the same feature. A generated implementation that looks right is not yet a verified, maintainable result.

| Section time | Slide | Activity |
|---|---:|---|
| 0–3 min | 32 | Introduce verification and take-home ownership. |
| 3–8 min | 33–34 | Review diffs, happy paths, edge cases, regressions, and limitations. |
| 8–28 min | 35 | **Demo 04 — Review, Test, and Package**: 20 minutes. |
| 28–35 min | 36 | Checkpoint 04, take-home artifact, and recap. |

### Prepare the class: evidence and risk (0–8 min)

**Objective:** Distinguish a plausible implementation, an automated test result, a manual workflow check, and a documented limitation.

**Say:** "Tests give us evidence about what they actually exercise. We also review the code, try the user workflow, and record what the app does not do."

**Show / Do:** Use Slides 33–34 to discuss code review, happy paths, edge cases, regressions, and risk. The status-update test illustrated on Slide 34 is a **future-state example**, not a test present in the starter.

**Discussion question:** "Which acceptance criterion does this test prove, and what does it not prove?"

**Learner participation:** Suggest one happy path and one edge case.

**Expected result:** A distinction between the existing Vitest helper tests and UI behavior that still requires verification.

**Verification:** Ask whether a passing unit test alone proves the browser workflow.

**Troubleshooting:** If learners confuse generated assertions with requirements, return to the approved plan and actual code.

### Demo 04 — Review, Test, and Package (Slide 35; 20 minutes)

**Learning objective:** Inspect and test the Demo 03 implementation against the approved plan, check regressions and limitations, and prepare an honest take-home handoff.

**Deliverable:** Verified behavior where evidence exists, focused tests and documentation, with unresolved issues clearly recorded.

#### A. Review the implementation against the plan (section time 8–11 min; 3 minutes)

**Say:** "Before asking for more code, let's inspect what changed and whether it solves the problem we agreed to solve."

**Show / Do:** Compare the approved plan with the actual working-tree and staged diffs; inspect `git status --short` for untracked files. If implementation commits exist, also compare the verified pre-implementation checkpoint with `HEAD`; for example, use `git diff demo-01 HEAD` only if that local tag exists and you have verified it. Check `package.json` and `package-lock.json` for unexpected dependency changes.

##### Compare the changes with the approved plan

**Purpose:** Get a source-backed review of correctness, scope, accessibility, shared state, and regressions before changing anything.

**💬 Copy-ready Copilot prompt**

```text
Review our current Mona Bank implementation against the approved support-case status-editing plan. Inspect the actual changes and identify any differences between the requested behavior and what was implemented. Examine correctness, scope, accessibility, shared-state handling, and potential regressions. Reference the changed source files and explain anything that still needs attention. Do not modify files yet.
```

**Learner participation:** Find an actual changed line and compare it with an acceptance criterion.

**Expected result:** A source-backed review that identifies gaps, not a blanket approval.

**Verification:** Inspect selected-ID handling, immutable state, accessibility, unrelated refactoring, dependencies, and any unexpected data handling or network access; this fictional UI is not a security or authentication system.

**Troubleshooting:** Challenge incorrect assumptions with source evidence and record any unresolved risk.

#### B. Review and improve test coverage (section time 11–15 min; 4 minutes)

**Say:** "A useful test expresses the behavior we agreed on. It should not simply repeat whatever the generated implementation happens to do."

**Show / Do:** Inspect the existing tests and ask for gaps. The starter uses Vitest with a Node test environment and helper tests in `src/utils/*.test.js`; it does not include browser or end-to-end testing infrastructure.

##### Identify missing test coverage

**Purpose:** Find coverage gaps against the acceptance criteria and get recommendations for focused tests.

**💬 Copy-ready Copilot prompt**

```text
Help me verify the support-case status-editing feature against our original acceptance criteria. Inspect the existing implementation and tests. Identify missing coverage for valid status changes, unknown case IDs, invalid statuses, preservation of unrelated case data, immutability, and regression risks. Also check that the existing Support search and filters remain correct. Recommend focused tests that demonstrate the intended behavior rather than merely reproducing the current implementation.
```

**Learner participation:** Review proposed assertions against the plan before accepting test changes.

**Expected result:** Coverage for a valid update, unknown ID, invalid status, unchanged unrelated cases and non-status fields, an unmutated original collection, and search/filter regressions. Check actual UI state after an update manually unless suitable UI test tooling has been explicitly approved.

**Verification:** Ensure invalid-input assertions match the behavior explicitly agreed in the plan, and that tests would detect a wrong case or mutated original. Do not require a specific helper implementation. After reviewing the recommendations, continue with the next prompt.

##### Add the reviewed tests

**Purpose:** Add only the focused tests the class reviewed, without changing application behavior.

**💬 Copy-ready Copilot prompt**

```text
Add only the focused tests we just reviewed against the approved acceptance criteria. Preserve the existing test setup and search behavior; show the test diff and do not change application behavior without discussing it first.
```

**Troubleshooting:** If a test encodes the wrong behavior, correct the assertion or clarify the plan before accepting it; do not add a testing framework solely to simulate a successful demo.

#### C. Run automated checks (section time 15–18 min; 3 minutes)

**Say:** "Let's run the checks and read the actual output, including any failure. A test count or green result from the starter is not evidence about our new feature."

**Show / Do:** From the learner's repository, run:

```bash
npm test
npm run build
npm run dev
```

`npm test` runs the configured Vitest suite once; `npm run build` makes a production build; `npm run dev` starts the Vite development server and prints its local URL. If the server is already running, reuse it instead of starting another. It remains running until stopped, for example with `Ctrl+C` in its terminal.

**Learner participation:** Read the actual exit status and failure details, and open the printed local URL.

**Expected result:** Observed test and build results, not an assumed count or success.

**Verification:** A failing command remains a failure until corrected and rerun; inspect the relevant error and changed files.

**Troubleshooting:** For a failed test, compare the assertion and implementation with the approved behavior before correcting either. For a failed build, inspect the first error and affected file, check dependencies and the Node version, then review the smallest in-scope correction and rerun the build. Do not conceal failures; if checks exceed the allotted time, record their real state and continue with a clearly labeled handoff.

#### D. Verify the user workflow (section time 18–24 min; 6 minutes)

**Say:** "Now we will test the user's path, the surrounding counts, and the limitation after a reload."

**Show / Do:** In the running learner app:

1. Open Support, clear filters, and choose an existing case. The starter seed has `SUP-1042` as `Open` and high priority; if it was changed earlier, set it back to `Open` first. Record its details, the current Open, Resolved, and High priority summaries, the active-case navigation count, and an unrelated case.
2. Open the case, change it to `Resolved`, and confirm the detail displays that status. Close the detail and confirm its list card reflects the change.
3. Check that the Open and High priority summaries and non-`Resolved` navigation count each decrease by one and the Resolved summary increases by one. The total stays unchanged. Check the dashboard's active-case insight if time allows; the sidebar badge may be hidden when the count is zero.
4. Filter by `Open` and then `Resolved`; the updated case should leave the former list and appear in the latter. Follow the approved decision for any detail view that was open during a filter-changing update.
5. Confirm the unrelated case and the selected case's non-status fields are unchanged. Test the control's label and keyboard operation, including closing the detail and returning focus.
6. Clear the status filter and search for `refund` and `Refund`; both should find the same matching Support case after the earlier improvement.
7. Reload the page. Confirm the local update does **not** persist: the seeded `SUP-1042` returns to `Open`. Other local, unpersisted UI changes also reset.

**Learner participation:** Predict the expected count changes before the click and identify one regression.

**Expected result:** The observed UI matches the approved plan and the local-state limitation.

**Verification / recovery:** If a count or filter is wrong, trace the shared-state update and derived values; if search regresses, compare with the saved Demo 01 change. Record failures, make only necessary corrections, and rerun affected checks. Never hide a failure to keep the demo moving.

#### E. Document and package the result (section time 24–28 min; 4 minutes)

**Say:** "Our take-home documentation should describe what we observed, including what does not persist."

**Show / Do:** Request a draft, review it against the actual implementation and command output, and only then apply an accurate update to the **learner's completed working copy**. This is not a change to the public starter's README.

##### Draft the README update

**Purpose:** Draft documentation from observed results so every claim can be reviewed before anything is applied.

**💬 Copy-ready Copilot prompt**

```text
Based on the implementation and verification results we have actually observed, draft a concise README update describing the new support-case status-editing functionality. Explain how users interact with it, how to run the application and tests, and the known limitation that changes are local UI state and do not persist after browser reload. Do not claim tests or checks passed unless their results are available. Keep the documentation appropriate for a learner take-home project.
```

**Learner participation:** Check each claim and correct or remove unsupported ones.

**Expected result:** A short, accurate feature description, commands, and reload limitation, plus recorded unresolved issues.

##### Optional: apply the reviewed README update

**Purpose:** Apply the documentation only after reviewing the draft and confirming its claims against actual verification results. Use it in the **learner's completed working copy**; never apply completed-solution documentation to the public starter's `main` branch.

**💬 Copy-ready Copilot prompt**

```text
Based on the implementation and verification results we have actually observed, update the README in this local Mona Bank workshop copy to document the completed support-case status-editing feature.

Explain how users change case statuses, how to run the application and tests, and the known limitation that status changes reset after browser reload.

Keep the documentation concise and appropriate for a learner take-home project. Do not claim checks passed unless their results are available. Do not push changes to the public starter repository.
```

Review the resulting README diff and confirm every command and behavioral claim. This preserves the draft → review → apply sequence.

**Verification:** Inspect `git status --short`, `git diff`, and `git diff --cached`; include committed changes and untracked files as appropriate. Keep the repository map from Demo 01 and the exact reviewed plan from Demo 02 with the learner's take-home handoff, either as companion notes or copies in their own working copy. Do not require a push to a shared repository.

**Troubleshooting:** If documentation claims a check passed without observed evidence, remove the claim or mark it unverified. If time runs out, preserve the work and list missing checks rather than declaring completion.

#### Optional: summarize the verification results (Slide 35)

**Purpose:** Condense the review, test, and documentation evidence into a short report learners can scan quickly, making it clear what was verified and what remains open. Run the actual checks first. This is optional, is not a learner deliverable, and does not extend the demo.

**💬 Copy-ready Copilot prompt**

```text
Create a concise, professional final verification report titled **"Mona Bank — Review, Test & Package"**.

Format the report into two clear sections:

**✅ Review & Test**
- Show the actual automated test result and production build result.
- Summarize the verified status-editing functionality.
- Summarize verified regression checks.

**📦 Document & Package**
- Confirm the README update only if it was completed.
- Summarize the documented functionality and usage.
- State the known limitations.

Use short, visually scannable lines and restrained emojis. Keep the response under 130 words so it is easy to read at a glance.

Use only results supported by actual commands, file changes, and observations in this conversation. Mark anything not verified as unverified. Do not modify files.
```

**Verification:** Check the report against observed test and build output and browser checks; a generated success summary is not independent evidence. Walk learners through both the **Review & Test** and **Document & Package** sections.

### Checkpoint 04 — Take-Home Artifact (Slide 36; section time 28–35 min)

**Objective / expected:** A reviewable take-home project containing:

1. The repository map from Demo 01.
2. The exact reviewed implementation plan from Demo 02.
3. The working support-case status-editing feature from Demo 03, plus the earlier case-insensitive search improvement.
4. Appropriate tests and documentation from Demo 04.

**Say:** "We asked, planned, built, and verified. Copilot helped at every stage, but we owned the scope, the evidence, and the final handoff. Use the same cycle on your next task."

**Show / Do:** Display the plan, feature, relevant test or result, and documentation; use `git status --short` and `git diff` to show the reviewable state.

**Learner participation:** Name one result they verified and one limitation or remaining question.

**Verification / recovery:** Check each artifact against what actually exists. If tests, build, UI checks, notes, or documentation are incomplete, label them as such and record the next step. A separate fallback working copy is useful only after it has been prepared and verified; do not publish completed solutions to the starter's `main` branch. When presenting the artifact, show a few clear examples—meaningful test coverage, observed passing output, the feature, or the handoff—rather than everything at once.

> [!TIP]
> Before delivery, run the full verification flow in your own environment: the implemented feature, test and build results, browser and keyboard checks, and timing. If you want a fallback working copy, prepare and verify it then; keep it private and do not publish its completed solution to the starter's `main` branch. Until it has been created and verified, do not claim that it exists or works.

#### Optional: present the take-home artifact (Slide 36)

**Purpose:** Where the Slide 35 summary shows the verification process, this one shows the finished take-home artifact: the tests and README learners leave with. Use it only after the relevant tests, build, and README work are complete, preferably in the learner's working copy.

**💬 Copy-ready Copilot prompt**

```text
Create a concise, easy-to-scan summary titled **"Mona Bank — Tests + README"** for our final workshop checkpoint.

Use two clearly separated sections:

**✅ Automated Verification**
- Show the actual results of `npm test`, including the number of passing tests.
- Show the actual result of `npm run build`.
- Format these as short terminal-style output snippets using results actually observed in this session.

**📄 README.md — Completed Project**
- Inspect the current README and show a short excerpt or accurate summary of the documented support-case status-editing feature.
- Include how to run the application and tests.
- Mention the known limitation: status changes reset after a browser reload.

Keep everything concise, professional, and visually balanced. Use clean Markdown, short lines, and minimal explanations.

The entire response should be compact enough to review on a single screen, with both sections clearly visible.

Only include results and documentation that actually exist. If anything hasn't been verified or documented, identify it rather than inventing evidence.

Do not modify files. This is a presentation summary of our completed work.
```

**Verification:** Confirm every result, filename, and test name against the actual output; never accept fabricated terminal logs, command timings, filenames, or test names.

---

**Previous:** [Demo 03: Build](03-DEMO-03-BUILD.md) · **Next:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md)
