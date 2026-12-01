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
- [Checkpoint 04](#checkpoint-04--take-home-artifact-slide-36-section-time-2835-min)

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

**Objective:** distinguish a plausible implementation, an automated test result, a manual workflow check, and a documented limitation.

**Say:** "Tests give us evidence about what they actually exercise. We also review the code, try the user workflow, and record what the app does not do."

**Show / do:** Use Slides 33–34 to discuss code review, happy paths, edge cases, regressions, and risk. The status-update test illustrated on Slide 34 is a **future-state example**, not a test present in the starter.

**Copy-ready question:** "Which acceptance criterion does this test prove, and what does it not prove?" **Participants:** suggest one happy path and one edge case. **Expected:** a distinction between the existing Vitest helper tests and UI behavior that still requires verification.

**Verify:** ask whether a passing unit test alone proves the browser workflow. **Troubleshooting:** if learners confuse generated assertions with requirements, return to the approved plan and actual code. **Optional screenshot:** a readable test assertion tied to an acceptance criterion, if one exists after implementation.

### Demo 04 — Review, Test, and Package (Slide 35; 20 minutes)

**Learning objective:** inspect and test the Demo 03 implementation against the approved plan, check regressions and limitations, and prepare an honest take-home handoff. **Deliverable:** verified behavior where evidence exists, focused tests and documentation, with unresolved issues clearly recorded.

#### A. Review the implementation against the plan (section time 8–11 min; 3 minutes)

**Say:** "Before asking for more code, let's inspect what changed and whether it solves the problem we agreed to solve."

**Show / do:** Compare the approved plan with the actual working-tree and staged diffs; inspect `git status --short` for untracked files. If implementation commits exist, also compare the verified pre-implementation checkpoint with `HEAD`; for example, use `git diff demo-01 HEAD` only if that local tag exists and you have verified it. Check `package.json` and `package-lock.json` for unexpected dependency changes.

**Copy-ready prompt:**

```text
Review our current Mona Bank implementation against the approved support-case status-editing plan. Inspect the actual changes and identify any differences between the requested behavior and what was implemented. Examine correctness, scope, accessibility, shared-state handling, and potential regressions. Reference the changed source files and explain anything that still needs attention. Do not modify files yet.
```

**Participants:** find an actual changed line and compare it with an acceptance criterion. **Expected:** a source-backed review that identifies gaps, not a blanket approval.

**Verify:** inspect selected-ID handling, immutable state, accessibility, unrelated refactoring, dependencies, and any unexpected data handling or network access; this fictional UI is not a security or authentication system. **Troubleshooting:** challenge incorrect assumptions with source evidence and record any unresolved risk. **Optional screenshot:** a focused, readable diff and its related criterion.

#### B. Review and improve test coverage (section time 11–15 min; 4 minutes)

**Say:** "A useful test expresses the behavior we agreed on. It should not simply repeat whatever the generated implementation happens to do."

**Show / do:** Inspect the existing tests and ask for gaps. The starter uses Vitest with a Node test environment and helper tests in `src/utils/*.test.js`; it does not include browser or end-to-end testing infrastructure.

**Copy-ready prompt:**

```text
Help me verify the support-case status-editing feature against our original acceptance criteria. Inspect the existing implementation and tests. Identify missing coverage for valid status changes, unknown case IDs, invalid statuses, preservation of unrelated case data, immutability, and regression risks. Also check that the existing Support search and filters remain correct. Recommend focused tests that demonstrate the intended behavior rather than merely reproducing the current implementation.
```

**Participants:** review proposed assertions against the plan before accepting test changes. **Expected:** coverage for a valid update, unknown ID, invalid status, unchanged unrelated cases and non-status fields, an unmutated original collection, and search/filter regressions. Check actual UI state after an update manually unless suitable UI test tooling has been explicitly approved.

**Verify:** ensure invalid-input assertions match the behavior explicitly agreed in the plan, and that tests would detect a wrong case or mutated original. Do not require a specific helper implementation. After reviewing the recommendations, ask:

```text
Add only the focused tests we just reviewed against the approved acceptance criteria. Preserve the existing test setup and search behavior; show the test diff and do not change application behavior without discussing it first.
```

**Troubleshooting:** if a test encodes the wrong behavior, correct the assertion or clarify the plan before accepting it; do not add a testing framework solely to simulate a successful demo. **Optional screenshot:** a short, meaningful test and its assertion.

#### C. Run automated checks (section time 15–18 min; 3 minutes)

**Say:** "Let's run the checks and read the actual output, including any failure. A test count or green result from the starter is not evidence about our new feature."

**Show / do:** From the learner's repository, run:

```bash
npm test
npm run build
npm run dev
```

`npm test` runs the configured Vitest suite once; `npm run build` makes a production build; `npm run dev` starts the Vite development server and prints its local URL. If the server is already running, reuse it instead of starting another. It remains running until stopped, for example with `Ctrl+C` in its terminal.

**Participants:** read the actual exit status and failure details, and open the printed local URL. **Expected:** observed test and build results, not an assumed count or success.

**Verify:** a failing command remains a failure until corrected and rerun; inspect the relevant error and changed files. **Troubleshooting:** for a failed test, compare the assertion and implementation with the approved behavior before correcting either. For a failed build, inspect the first error and affected file, check dependencies and the Node version, then review the smallest in-scope correction and rerun the build. Do not conceal failures; if checks exceed the allotted time, record their real state and continue with a clearly labeled handoff. **Optional screenshot:** actual successful results only if observed and readable.

#### D. Verify the user workflow (section time 18–24 min; 6 minutes)

**Say:** "Now we will test the user's path, the surrounding counts, and the limitation after a reload."

**Show / do:** In the running learner app:

1. Open Support, clear filters, and choose an existing case. The starter seed has `SUP-1042` as `Open` and high priority; if it was changed earlier, set it back to `Open` first. Record its details, the current Open, Resolved, and High priority summaries, the active-case navigation count, and an unrelated case.
2. Open the case, change it to `Resolved`, and confirm the detail displays that status. Close the detail and confirm its list card reflects the change.
3. Check that the Open and High priority summaries and non-`Resolved` navigation count each decrease by one and the Resolved summary increases by one. The total stays unchanged. Check the dashboard's active-case insight if time allows; the sidebar badge may be hidden when the count is zero.
4. Filter by `Open` and then `Resolved`; the updated case should leave the former list and appear in the latter. Follow the approved decision for any detail view that was open during a filter-changing update.
5. Confirm the unrelated case and the selected case's non-status fields are unchanged. Test the control's label and keyboard operation, including closing the detail and returning focus.
6. Clear the status filter and search for `refund` and `Refund`; both should find the same matching Support case after the earlier improvement.
7. Reload the page. Confirm the local update does **not** persist: the seeded `SUP-1042` returns to `Open`. Other local, unpersisted UI changes also reset.

**Participants:** predict the expected count changes before the click and identify one regression. **Expected:** the observed UI matches the approved plan and the local-state limitation.

**Verify / recovery:** if a count or filter is wrong, trace the shared-state update and derived values; if search regresses, compare with the saved Demo 01 change. Record failures, make only necessary corrections, and rerun affected checks. Never hide a failure to keep the demo moving. **Optional screenshot:** the verified status control and updated display, if the actual result is legible.

#### E. Document and package the result (section time 24–28 min; 4 minutes)

**Say:** "Our take-home documentation should describe what we observed, including what does not persist."

**Show / do:** Request a draft, review it against the actual implementation and command output, and only then apply an accurate update to the **learner's completed working copy**. This is not a change to the public starter's README.

**Copy-ready prompt:**

```text
Based on the implementation and verification results we have actually observed, draft a concise README update describing the new support-case status-editing functionality. Explain how users interact with it, how to run the application and tests, and the known limitation that changes are local UI state and do not persist after browser reload. Do not claim tests or checks passed unless their results are available. Keep the documentation appropriate for a learner take-home project.
```

**Participants:** check each claim and correct or remove unsupported ones. **Expected:** a short, accurate feature description, commands, and reload limitation, plus recorded unresolved issues.

**Verify:** inspect `git status --short`, `git diff`, and `git diff --cached`; include committed changes and untracked files as appropriate. Keep the repository map from Demo 01 and the exact reviewed plan from Demo 02 with the learner's take-home handoff, either as companion notes or copies in their own working copy. Do not require a push to a shared repository.

**Troubleshooting:** if documentation claims a check passed without observed evidence, remove the claim or mark it unverified. If time runs out, preserve the work and list missing checks rather than declaring completion. **Optional screenshot:** a concise, accurate README or handoff excerpt.

### Checkpoint 04 — Take-Home Artifact (Slide 36; section time 28–35 min)

**Objective / expected:** a reviewable take-home project containing:

1. The repository map from Demo 01.
2. The exact reviewed implementation plan from Demo 02.
3. The working support-case status-editing feature from Demo 03, plus the earlier case-insensitive search improvement.
4. Appropriate tests and documentation from Demo 04.

**Say:** "We asked, planned, built, and verified. Copilot helped at every stage, but we owned the scope, the evidence, and the final handoff. Use the same cycle on your next task."

**Show / do:** Display the plan, feature, relevant test or result, and documentation; use `git status --short` and `git diff` to show the reviewable state. **Participants:** name one result they verified and one limitation or remaining question.

**Verify / recovery:** check each artifact against what actually exists. If tests, build, UI checks, notes, or documentation are incomplete, label them as such and record the next step. A separate fallback working copy is useful only after rehearsal; do not publish completed solutions to the starter's `main` branch. Choose a small number of legible screenshots—meaningful test coverage, observed passing output, the feature, or the handoff—rather than duplicating tiny screenshots.

**Rehearsal:** **TBD — DEMO VALIDATION REQUIRED** for the implemented feature, test and build results, browser and keyboard checks, timing, and screenshots. Before delivery, prepare and verify a separate fallback working copy after rehearsal; keep it private and do not publish its completed solution to the starter's `main` branch. Until it has been created and verified, do not claim that it exists or works.

---

**Previous:** [Demo 03: Build](03-DEMO-03-BUILD.md) · **Next:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md)
