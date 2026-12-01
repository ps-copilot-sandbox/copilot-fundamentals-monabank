# 🔍 Demo 01: Ask

Investigate the starter with Copilot, verify explanations against source, and finish with one small supervised improvement.

**Guides:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md) · **[Demo 01: Ask](01-DEMO-01-ASK.md)** · [Demo 02: Plan](02-DEMO-02-PLAN.md) · [Demo 03: Build](03-DEMO-03-BUILD.md) · [Demo 04: Verify](04-DEMO-04-VERIFY.md)

| Learning stage | Slides | Demo instructional block | Section |
|---|---|---:|---:|
| Ask | 14; checkpoint 15; improvement 16 | 35 minutes | 50 minutes |

**Learning objective:** Teach a repeatable way to investigate an unfamiliar repository with Copilot, verify its explanations, and only then make a small supervised improvement.

**Expected deliverable:** A source-verified repository map and read-only Checkpoint 01, followed by the reviewed search improvement and Checkpoint 01B.

> [!IMPORTANT]
> The investigation and Checkpoint 01 are read-only. The supervised search change begins on Slide 16.

**Shared preparation and recovery:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md).

## 🧭 In this guide

- [Run of show and timing note](#section-02-timing--50-minutes-total)
- [Application tour and orientation](#912-min--tour-the-application-slide-14)
- [Repository map and opening prompt](#1724-min--live-repository-map-slide-14)
- [Verified source reference](#verified-mona-bank-reference-for-the-instructor)
- [Independent investigation](#2939-min--independent-investigation-slide-14)
- [Checkpoint 01](#4041-min--checkpoint-01-slide-15)
- [Supervised search improvement](#4150-min--first-supervised-improvement-slide-16)
- [Checkpoint 01B and transition](#step-5--checkpoint-01b-and-transition-4950-min)
- [Preserve or restore the delivery copy](#preserve-or-restore-after-delivery)
- [Follow-up prompt library](#follow-up-prompt-library)

---

## Section 02 — Collaborate with Copilot

**Goal:** teach a repeatable way to investigate an unfamiliar repository with Copilot, verify its explanations, and only then make a small supervised improvement. Mona Bank is the default example; with another suitable repository, substitute its setup, entry point, one observable feature, evidence, and a comparably small improvement. Demo 01 and Checkpoint 01 are read-only; the required search improvement starts only on Slide 16.

### Section 02 timing — 50 minutes total

The three blocks are **0–5: introduction (Slides 10–13)**, **5–40: Demo 01 (Slide 14)**, and **40–50: Checkpoint 01 and the supervised improvement (Slides 15–16)**. That is exactly **5 + 35 + 10 = 50 minutes**; there is no separate buffer. All times below are elapsed from the start of Section 02.

| Section time | Slide | Activity |
| --- | --- | --- |
| 0–5 | 10–13 | Introduction: interaction styles, conversation, and better requests |
| 5–9 | 14 | Get the project, show its structure, and introduce setup |
| 9–12 | 14 | Tour the running application |
| 12–17 | 14 | Orient in an unfamiliar repository |
| 17–24 | 14 | Run the live repository-mapping prompt |
| 24–29 | 14 | Verify the map and trace the Support workflow |
| 29–39 | 14 | Independent worksheet investigation |
| 39–40 | 14 | Share one observation and transition |
| 40–41 | 15 | Checkpoint 01: confirm understanding |
| 41–42 | 16 | 1: show the problem |
| 42–44 | 16 | 2: ask Copilot for help |
| 44–47 | 16 | 3: review and apply the suggestion |
| 47–49 | 16 | 4: confirm the improvement |
| 49–50 | 16 | 5: Checkpoint 01B and transition |

These are delivery targets; confirm them during your practice run. **Slide 14 labels the live demonstration as 18 minutes.** This guide's 35-minute instructional block adds setup, application and repository orientation, source verification, and independent practice around that live exploration; the live mapping prompt itself is scheduled for seven minutes. Follow the 35-minute allocation so the section still totals 50 minutes.

The Slide 16 change is only case-insensitive Support search, not status editing. Later, **Demo 02 (Slide 23)** plans support-case status editing, **Demo 03 (Slide 30)** implements the reviewed plan, and **Demo 04 (Slide 35)** reviews, tests, and documents it.

**Ask — this section:** explore existing code, ask questions and follow up, understand a small problem, review a simple suggestion, then apply and confirm the improvement. No formal implementation plan, acceptance-criteria document, or risk assessment is required for this small change.

**Plan — next section:** scope a larger feature, identify affected components and files, develop a structured implementation approach, define acceptance criteria and validation steps, and review the plan before implementation. Build then delegates that reviewed plan to an agent; Verify thoroughly tests, reviews, and documents the result. Those later stages are not part of this supervised search exercise.

### 0–5 min — Initial instructional slides (Slides 10–13)

**Timing:** 5 minutes within the 50-minute Section 02.

**Objective:** introduce interaction styles, conversational collaboration, and the ingredients of an effective request.

**Say:** “Choose an interaction style that fits your goal, give Copilot useful context and a clear task, and refine the conversation with focused follow-up questions. We will verify its answers before asking it to change anything.”

**Show / Do:** Present Slides 10–13 covering these concepts. Transition to the prepared repository and Slide 14; do not add another slide segment later.

**Copilot prompt:** None needed here; the first live prompt appears in the repository-mapping activity.

**Expected result:** Learners understand that a conversation can begin read-only and become a supervised implementation only after review.

**Learner participation:** Invite learners to identify one detail that would make a request clearer, such as context or a desired output.

**Verification:** Ask: “What can you do when Copilot's first answer is unclear?” Look for a focused follow-up and verification.

**Troubleshooting / fallback:** If slides take longer than expected, shorten examples within the existing schedule rather than silently extending the section. Note any overrun and recover it in later segments; there is no separate buffer.

### 5–9 min — Get the project (Slide 14)

**Timing:** 4 minutes; environment setup is completed before class.

**Objective:** recognize how to obtain, prepare, and open the same project in a browser and Copilot.

**Say:** “A clone includes Git history and supports branches, diffs, and checkpoints, which are useful when we change code. A ZIP is a snapshot without that history; it is fine for reading, but we would need to initialize Git or obtain a clone to use Git checkpoints. Today I'll show the workflow rather than wait for a fresh installation.”

**Show / Do:** Open the public [Mona Bank repository](https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank), its README, and **Code** menu. Point to clone and **Download ZIP**. Show the local repository tree, including `src/`, `public/`, and `package.json`. In the prepared delivery clone's terminal, show the current directory and versions; point to the install, test, build, and dev commands in the README. Show the running browser tab, then open the same folder in the GitHub Copilot App and identify its repository/file view and conversation. UI labels can vary by version.

**Copy-ready command:** Show the commands in [Before the workshop](00-BEFORE-THE-WORKSHOP.md#before-the-workshop); the live check can be:

```bash
node --version
npm --version
```

**Expected result:** Participants see where to obtain the project and that a prepared local clone can run the app and be inspected in Copilot. Vite prints a local address; the baseline test suite and build were checked during preparation.

**Learner participation:** Follow along in the README; note whether your local folder and Copilot are ready. No one needs to install during this window.

**Verification:** Ask: “What does a clone give us that a ZIP does not, and which local folder should Copilot open?” A correct answer mentions Git history/checkpoints and the folder containing `package.json`.

**Troubleshooting / fallback:** If a participant cannot install or run the app, have them follow the instructor's shared browser and source; pair them with a working participant for the worksheet. Resolve Node, network, or permissions after the session or while others continue. If Copilot opens the wrong folder, select the folder containing `package.json` and confirm it can read `src/App.jsx`; do not assume GitHub URL access means the local folder is open.

### 9–12 min — Tour the application (Slide 14)

**Timing:** 3 minutes.

**Objective:** connect the visible application to the source investigation that follows.

**Say:** “The browser tells us what the app does; Copilot helps us investigate how the source produces it. We will verify its explanations ourselves. All money, accounts, cards, and support cases here are simulated.”

**Show / Do:** In the running app click **Dashboard** (balances, cash flow, insights), **Transactions** (transaction list and filters), **Accounts & Cards** (accounts and simulated card controls), then **Support** (case list, search and filters). Open a case to show its read-only details and close it. Leave Support visible; this is the workshop's primary scenario.

**Command / prompt:** None needed; use the local URL printed by `npm run dev`.

**Expected result:** Learners can distinguish four areas and see a Support case, its status, and the search/filter controls. No money moves and no real service is contacted.

**Learner participation:** Follow the tour in their own browser or on the shared screen; describe one observable Support behavior.

**Verification:** Ask: “Which tool shows the running behavior, and which will help us investigate its implementation?” Listen for browser versus Copilot/source.

**Troubleshooting / fallback:** Use the shared browser if a local server is unavailable; if the address fails, use Vite's printed URL and confirm the server is still running. If the instructor's app is also unavailable, walk through the page components in `src/pages/` instead and say that you are not showing live behavior.

### 12–17 min — Orient before prompting (Slide 14)

**Timing:** 5 minutes.

**Objective:** practice the initial questions experienced developers ask and relate interaction styles to the task.

**Say:** “Before asking for a solution, orient yourself: **purpose**—what does it do? **Technology**—what languages and frameworks? **Project instructions**—what does the README say? **Dependencies and scripts**—what does `package.json` tell us? **Entry point**—where does execution begin? **Structure**—where is important logic? **Data flow**—where does information originate and reach the screen? **Verification**—where are the tests and how can we check claims?” Finding the entry point and tracing one feature is more useful than trying to understand every file at once.

**Show / Do:** Open `README.md`, `package.json`, `index.html`, `src/main.jsx`, and the `src/` tree. Point out JavaScript/JSX, React, Vite, CSS, and Vitest; `data/`, `pages/`, `components/`, and `utils/`; and adjacent `*.test.js` files. Briefly contrast a conversational, read-only investigation with an implementation request: choose an interaction style that matches the task, and make the boundary explicit.

**Copy-ready command:** In a terminal at the repository root, `npm test` runs the baseline tests; point to it without spending this window rerunning installation.

**Expected result:** Learners see evidence for the stack, scripts, entry chain, and test locations rather than relying on a guess.

**Learner participation:** Pick one question from the list and point to a file likely to answer it.

**Verification:** Ask why starting with `index.html` and one feature is more manageable than asking Copilot to explain all files.

**Troubleshooting / fallback:** If file navigation is unfamiliar, use the repository tree or a file-name search and read the files together. Do not mistake `package.json` scripts or imports for proof of runtime behavior without following them.

### 17–24 min — Live repository map (Slide 14)

**Timing:** 7 minutes; strictly read-only.

**Objective:** model a useful request and an iterative conversation, not a one-shot answer.

**Say:** “We are asking for orientation, not a code change. The request names the task and our beginner context, identifies one workflow, requests paths and function names as evidence, and constrains Copilot to read-only work. We'll review the answer and ask focused follow-ups.”

**Show / Do:** In the GitHub Copilot App confirm the local Mona Bank folder is the active context. Paste the official prompt below into a conversation. Show how Copilot approaches the repository and read the answer selectively; do not accept or request edits. Choose at most one follow-up from the library below if time permits.

#### Official opening prompt: map the repository

**Purpose:** Model a read-only request that gives beginner context, focuses on one workflow, and asks for file paths and function names you can verify.

**💬 Copy-ready Copilot prompt**

```text
I'm new to this repository and have no prior knowledge of how it works. Act as an experienced developer helping me understand an unfamiliar codebase before making any changes. First, explain in simple terms what this application does, how it starts, and how its main components are organized. Then create a concise repository map showing the most important files, their responsibilities, and how they connect. Focus on one specific workflow: how support cases are loaded, filtered, and displayed on the Support page. Trace that workflow from the original data source through the relevant functions and components to what the user sees on screen. Reference actual file paths and function names so I can verify your explanation myself, and explain where important functions are defined and called. Avoid unnecessary technical jargon, clearly identify anything you're uncertain about, and finish by suggesting two useful follow-up questions that would deepen my understanding. Do not modify any code or implement improvements; this exercise is strictly about understanding the existing repository.
```

**Expected result:** A useful answer identifies purpose, stack, startup, major directories, and a connected Support data flow with actual paths, definitions, and callers; it marks uncertainty and suggests two follow-ups. See the verified reference below. This is the target, not a promised Copilot response.

**Learner participation:** Listen for one specific claim and one path they can check. Suggest a concise follow-up, such as “Where is `filterIssues` called?”

**Verification:** A vague tree with no responsibilities, an invented backend/API, missing paths, unsupported claims, or an instruction to edit files is inadequate. Ask Copilot to cite the relevant source, open it, and compare. If an answer is too broad, narrow to the Support flow or a single function; ask for plain-language clarification. Treat confidence as a claim, not proof.

**Troubleshooting / fallback:** If Copilot cannot access the intended repository, confirm the local folder and access, then ask it to open `src/App.jsx`; do not paste private material into another service. If it is slow, use the verified reference below, clearly label it as a fallback, and continue within the scheduled time. If no file references appear, use follow-up F; if a claim is wrong, correct it with the source and ask Copilot to revise.

#### Verified Mona Bank reference for the instructor

- **Startup:** `index.html` contains `#root` and loads `src/main.jsx`; `main.jsx` imports styles and renders `App` through React `createRoot`. `src/App.jsx` determines the current page from the URL hash, listens for hash changes, and renders the selected page.
- **Cases:** `src/data/issue-seed.json` is imported by `App.jsx` as `issueSeed`; `const [issues] = useState(issueSeed)` holds the list and passes it to `SupportPage` and `DashboardPage`. No status setter is present.
- **Filtering:** `src/pages/SupportPage.jsx` owns filter state and calls `filterIssues(issues, filters)` to produce `visibleIssues`. `src/utils/filters.js` defines `filterIssues`, `matchesSearch`, and `matchesField`; the current search uses case-sensitive `includes` on title, description, and ID, while the other filters require exact values or `All`.
- **Display and interaction:** `SupportPage` passes filters and `updateFilter` to `IssueFilters`; `IssueFilters` passes the query to `SearchField`, whose input change sends the new value back through `onChange`. The parent updates state, React renders again, and the page passes `visibleIssues` to `IssueList`, which displays `IssueCard` items or an empty state. Selecting a card stores its ID and shows the read-only `IssueDetail`.
- **Tests and contrast:** `src/utils/filters.test.js` tests empty and matching searches, fields, combinations, and non-mutation; it does not establish case-insensitive search. `src/utils/transactions.js` defines `filterTransactions`, called from `src/pages/TransactionsPage.jsx`; transaction search trims and lowercases its query and compares lowercased merchant/memo fields. These are different workflows, not a shared Support search helper.

### 24–29 min — Validate the map (Slide 14)

**Timing:** 5 minutes.

**Objective:** verify claims in source and distinguish observed code from Copilot assumptions.

**Say:** “A plausible explanation is a starting point. Let's follow one claim from the original data to the visible list and check the code ourselves.”

**Show / Do:** Open `index.html` → `src/main.jsx` → `src/App.jsx`; identify the JSON import and `issues` passed to `SupportPage`. Open `src/pages/SupportPage.jsx`, locate `filterIssues(issues, filters)` and the `IssueList` prop. Open `src/utils/filters.js` for the definition, then `src/components/IssueList.jsx` and `IssueCard.jsx` for rendering. Follow the input callback through `SearchField` and `IssueFilters` if time allows.

**Copilot prompt:** If evidence is missing, use [F — Verify the explanation](#f--verify-the-explanation) from the follow-up library; no code changes are permitted.

**Expected result:** Learners can point to at least one source-backed link in the chain, identify `filterIssues`' definition and call, and recognize that the list receives already-filtered cases.

**Learner participation:** Choose a claim from the map, open its path, and identify the code that supports or contradicts it.

**Verification:** Ask: “Where are cases first imported, where are they filtered, and which component displays them?” Accept a correct explanation without requiring exact filename memorization.

**Troubleshooting / fallback:** If a map invents a relationship, show the actual import or call and ask Copilot to correct the explanation. If it cannot access a file, inspect it directly in the local repository; use the verified reference, not an invented answer.

### 29–39 min — Independent investigation (Slide 14)

**Timing:** 10 minutes.

**Objective:** practice choosing focused questions, following up, and verifying evidence.

**Say:** “Use the worksheet as a menu, not a checklist. Choose two or three questions about a feature you care about, follow up on one answer, and check at least one claim in the source.”

**Show / Do:** Open [10 Questions to Understand Any Repository with Copilot](../workshop/REPOSITORY-INVESTIGATION.md); demonstrate replacing a placeholder such as `[feature]` with `Support case search`. Keep the exercise read-only and give a two-minute warning.

#### Example worksheet prompt: trace a feature

**Purpose:** Demonstrate how to adapt a worksheet prompt before learners choose two or three of their own. This is worksheet question 5 with `[feature]` replaced by `Support case search`.

**💬 Copy-ready Copilot prompt**

```text
Trace Support case search from its original data source through the relevant functions and components to the behavior a user sees. Cite actual files, definitions, and call sites, and identify anything you cannot verify. Do not modify files.
```

**Expected result:** Each learner has a discovery, one follow-up question, and a source location or other evidence to share; responses will differ.

**Learner participation:** Choose two or three prompts, ask at least one follow-up, and independently verify a claim in a source file. Note any uncertainty and complete the short reflection; participants with access problems can work alongside a partner.

**Verification:** Circulate and ask learners to show a path and the code supporting a claim. A useful explanation links behavior to evidence, not just a pasted response.

**Troubleshooting / fallback:** If Copilot is unavailable, pair up or use the shared source and verified reference. If a learner falls behind, start with one worksheet question, ask one follow-up verbally, and verify one claim with a partner; mark the remaining investigation as incomplete and preserve the share-out at section minute 39.

### 39–40 min — Share and transition (Slide 14)

**Timing:** 1 minute.

**Objective:** connect an independently verified discovery to the checkpoint.

**Say:** “Share one useful thing you learned and the source you checked. We care more about the relationships than memorizing filenames.”

**Show / Do:** Invite one brief observation and point to the source file that supports it. Transition to Slide 15 without modifying code.

#### Example follow-up: find a definition and its caller

**Purpose:** If useful, offer this short follow-up to show how a focused question produces evidence learners can check.

**💬 Copy-ready Copilot prompt**

```text
Where is filterIssues defined and where is it called?
```

**Expected result:** Participants hear a claim and its evidence, such as a `filterIssues` call in `SupportPage`.

**Learner participation:** Share a finding or compare it with a partner's.

**Verification:** Ask the speaker how the cited code supports their observation.

**Troubleshooting / fallback:** If no one is ready, show one link in the verified reference above and invite learners to finish checking their own findings later.

### 40–41 min — Checkpoint 01 (Slide 15)

**Timing:** 1 minute; read-only.

**Objective:** check understanding, not memorization. No code changes occur during Demo 01 or Checkpoint 01.

**Say:** “In your own words: what does Mona Bank do, where does it start, and how does a Support case reach the screen? Point to the filtering logic, tell us how you checked a Copilot claim, and suggest one follow-up question.”

**Show / Do:** Show Slide 15. Ask learners to point to or describe the entry point, relevant Support files, the data flow, and the place where filtering happens. Accept navigation to a file rather than exact filename recall.

**Copilot prompt:** None required. If learners need an example of a meaningful follow-up, point back to [the share-out follow-up](#example-follow-up-find-a-definition-and-its-caller).

**Expected result:** Learners can explain that Mona Bank is a fictional banking app; locate `index.html` → `src/main.jsx` → `src/App.jsx`; and trace `src/data/issue-seed.json` → `App.jsx` → `SupportPage` → `filterIssues` in `src/utils/filters.js` → `IssueList`/`IssueCard`. They can locate these Support files, cite at least one source-verified claim, and formulate a useful follow-up.

**Learner participation:** Respond aloud or point to the relevant files and evidence in a partner's view.

**Verification:** Listen for purpose, startup, data flow, filtering, a checked claim, and a follow-up; assess reasoning and the ability to locate evidence, not filename memorization.

**Troubleshooting / fallback:** If the chain is unclear, point to one link in the verified reference and mark any remaining uncertainty for follow-up. Do not make edits or extend Section 02.

### 41–50 min — First supervised improvement (Slide 16)

**Timing:** 9 minutes: show the problem (1), ask for help (2), review and apply (3), confirm (2), and complete Checkpoint 01B (1).

**Objective:** complete the required, supervised improvement to make Support-case text search case-insensitive through **Ask → Review → Apply → Confirm**. Work in the prepared delivery clone, not the pristine public starter. Keep this conversational: no formal plan or multi-file implementation exercise. Keep to the timing and observe the actual results rather than assuming success.

#### Step 1 — Show the problem (41–42 min)

**Timing / objective:** 1 minute to connect the observed behavior to the search logic just investigated.

**Say:** “We traced Support search to `matchesSearch`. Let's first observe a real usability problem: users shouldn't need to guess capitalization to find the same case.”

**Show / Do:**

1. Open the running Mona Bank application at the URL printed by Vite and select **Support**.
2. Clear the query and set category, priority, and status to their **All** options.
3. Enter `refund`: the starter should show one case, `SUP-1039`.
4. Replace it with `Refund`: the starter should show zero cases and the empty state.
5. Explain that the current comparisons in `src/utils/filters.js` are case-sensitive; the two inputs express the same search to a user but yield different results.

**Copilot prompt:** None yet; enter `refund` and `Refund` in the Support search field.

**Expected result:** The baseline demonstrates one result versus zero, with the other filters cleared.

**Learner participation:** Repeat the two searches or follow the shared browser; predict which function will need attention.

**Verification:** Confirm the visible result count and case, then point to the case-sensitive `includes` calls in `matchesSearch`.

**Troubleshooting / fallback:** If the counts differ, reset all filters, confirm the intended baseline and running delivery clone, and inspect `matchesSearch`. Do not describe the baseline as verified until observed. If a learner cannot run the app, pair them with someone who can and note any independent verification still outstanding.

#### Step 2 — Ask Copilot for help (42–44 min)

**Timing / objective:** 2 minutes to ask for a small, understandable suggestion without edits.

**Say:** “Describe what you see and ask for help with one small change. We want to understand the suggestion before applying it, not ask for a formal plan.”

**Show / Do:** In the GitHub Copilot App, confirm the delivery clone is active and submit the prompt below. Read the suggested change in `matchesSearch` in `src/utils/filters.js`. Explain why this beginner prompt works: it describes an observable problem and desired outcome, constrains unrelated changes, asks for a small suggestion with an explanation, and keeps the learner responsible for review.

##### Ask for a small, reviewable suggestion

**Purpose:** Describe the observed problem and ask for an explanation and the smallest change, without editing files yet.

**💬 Copy-ready Copilot prompt**

```text
On the Mona Bank Support page, searching for 'refund' finds a case, but searching for 'Refund' finds nothing. Help me understand why this happens and suggest the smallest code change to make the search case-insensitive. Keep the existing layout, data, and other filters unchanged. Show me the specific change you recommend and briefly explain why it works. Don't modify any files until I've reviewed your suggestion.
```

**Expected result:** Copilot explains the case-sensitive comparison and shows a localized suggested change, without editing files. No formal implementation plan is needed.

**Learner participation:** Identify the suggested change and ask a follow-up if its purpose is unclear.

**Verification:** Compare the suggestion with `matchesSearch`; it should address the actual comparison and remain unapplied until reviewed.

**Troubleshooting / fallback:** If Copilot lacks repository access, reopen the delivery folder. If the answer is broad or unclear, ask it to focus only on `matchesSearch` and explain the specific change. If edits appear early, stop and inspect them without discarding anyone's work.

#### Step 3 — Review and apply the suggestion (44–47 min)

**Timing / objective:** 3 minutes to understand the suggestion, apply it, and review the resulting diff.

**Say:** “Comparing temporary copies in the same letter case lets `refund` and `Refund` match the same text without changing how the original case is displayed. Let's check that the suggestion does only that.”

**Show / Do:** Inspect the suggested change in the actual search logic. Confirm it compares the query and searched fields consistently, preserves original data and displayed capitalization, and leaves case-ID search, empty search, and category/priority/status filters intact. Reject unrelated refactoring, layout changes, Transactions search changes, or status editing. If the suggestion is satisfactory, send the simple follow-up below and inspect the resulting diff in the app or with `git diff`.

If Copilot requests permission, read the request before approving it. Permission behavior varies by environment; review the suggestion and the resulting change even if no separate dialog appears.

##### Apply the reviewed change

**Purpose:** Apply the suggestion only after the class has reviewed and accepted it, and see exactly what changed.

**💬 Copy-ready Copilot prompt**

```text
Apply that small change. Keep the rest of the application unchanged, and show me what you modified.
```

**Expected result:** Copilot applies the small reviewed change and shows what it modified; success still needs confirmation.

**Learner participation:** Explain why the comparison fixes the problem, then review the changed lines in their delivery clone or with a partner.

**Verification:** Match the resulting diff to the suggestion and confirm there are no unrelated edits. Use `git status --short` to find changed or untracked files; if changes are staged, also inspect `git diff --cached`.

**Troubleshooting / fallback:** Ask a focused follow-up if a changed line is unclear. If extra files or unrelated edits appear, stop and review them rather than accepting them blindly. If the change is still running or awaiting permission, do not assume it has completed.

#### Step 4 — Confirm the improvement (47–49 min)

**Timing / objective:** 2 minutes to confirm the visible result and an existing filter; run relevant existing tests if time permits.

**Say:** “The change is not complete because Copilot says it is. We will inspect it and check the behavior ourselves.”

**Show / Do:**

1. Return to the running Support page. With category, priority, and status set to **All**, search `refund`; confirm `SUP-1039` appears. Search `Refund`; confirm the **same case** appears.
2. Clear the query and confirm the full list returns.
3. Set category to `Refunds` and verify the filter still works; then reset it.
4. If time permits, run the relevant existing tests below and inspect the actual result. Do not claim tests pass unless they have been run.

**Copy-ready command** from the delivery clone, if time permits:

```bash
npm test -- src/utils/filters.test.js
```

These existing helper tests do not establish case-insensitive behavior by themselves; the browser checks still matter. Do not turn this activity into test-suite design or a multi-file change. Thorough testing, review, and documentation belong to the later Verify stage.

**Expected result:** Both queries return `SUP-1039`, clearing returns the full list, and the chosen filter behaves as before. Report the actual test outcome if tests ran, or say they were not run.

**Learner participation:** Repeat the searches and filter check in a working delivery clone and explain what they observed.

**Verification:** Confirm the same case appears for both searches, original capitalization remains, and the list and filter behave correctly. Do not infer success from Copilot's explanation or an earlier result.

**Troubleshooting / fallback:** If results differ, reset the filters, confirm Vite is serving the edited clone, and inspect the comparison together. If an existing test fails, read the failure and ask Copilot to explain it; do not disable it or claim success. If the result cannot be confirmed, mark Checkpoint 01B incomplete and preserve the work for follow-up.

#### Step 5 — Checkpoint 01B and transition (49–50 min)

**Timing / objective:** 1 minute to confirm the small improvement and naturally introduce the Plan stage. Checkpoint 01B is separate from the read-only Checkpoint 01 on Slide 15.

**Say:** “We just used Copilot to understand unfamiliar code and make a small improvement. That worked because the change was focused and easy to review. But what happens when a request is bigger, touches several files, or introduces new functionality? That's where planning becomes valuable. Let's explore that next.”

**Show / Do:** Point to the reviewed search change and confirmed browser result, then transition to Demo 02's planning activity for support-case status editing. Do not introduce or implement that feature here.

**Copilot prompt:** None needed; use the transition above.

**Expected result:** **One small, reviewed, working improvement through conversational collaboration with Copilot.** Only confirm completion when the result was actually observed.

**Learner participation:** Explain the small change and how they confirmed it; report any unfinished work.

**Verification:** Confirm the suggestion was understood, the diff was reviewed, and both searches and a filter were checked. If tests were skipped, say so; do not equate a skipped test run with a passing one.

**Troubleshooting / fallback:** If implementation or verification is incomplete, say so and record the next action without extending the 50-minute section. Preserve the work before any recovery; do not erase it to meet the schedule.

#### Preserve or restore after delivery

After review, in the **delivery clone**, an instructor may preserve the completed state as a local checkpoint for later demos. First inspect the status, both unstaged and staged changes, and any existing checkpoint:

```bash
git status --short
git diff
git diff --cached
git tag -l demo-01
```

If unrelated work is staged, do not continue to commit it. If the tag already exists, inspect it rather than moving it, and choose a different checkpoint name if needed. The example stages the expected search helper; adjust the path only if the reviewed change requires it. Inspect the staged change before committing:

```bash
git add src/utils/filters.js
git diff --cached
```

Only when the staged diff contains exactly the reviewed work, create the checkpoint:

```bash
git commit -m "Complete Demo 01 Support search"
git tag demo-01
```

The commit and tag are local unless deliberately shared. To restore the original starter without overwriting work, create a **new clone** from the pristine clone's verified `baseline` tag as described in [Checkpoints and restoring](00-BEFORE-THE-WORKSHOP.md#checkpoints-and-restoring); keep the delivery clone and its uncommitted work. A ZIP has no Git history or tags: retain an untouched extracted copy and make a separate working copy instead.

### Follow-up prompt library

Select follow-ups according to the time available; do **not** run all eight live. Use them conversationally after the opening prompt, adjusting the repository context where appropriate.

#### A — Understand the entry point

**Purpose:** Practice following startup.

**💬 Copy-ready Copilot prompt**

```text
Walk me through what happens when this application starts. Begin at its entry point and explain how the main application and its pages are initialized. Reference the actual files involved.
```

**Expected result:** `index.html`, `src/main.jsx`, and `src/App.jsx`, including hash-based page selection.

**Facilitate:** Open the script tag and the `createRoot` call together.

#### B — Trace a feature

**Purpose:** Connect data, functions, and display.

**💬 Copy-ready Copilot prompt**

```text
Focus only on the Support page. Trace how support cases move from their original data source through filtering to the components that display them. Show the important functions and where they are called.
```

**Expected result:** The JSON → `App` → `SupportPage` → `filterIssues` → `IssueList`/`IssueCard` chain.

**Facilitate:** Have a learner find one import and one call.

#### C — Understand a function

**Purpose:** Learn to inspect inputs, output, definition, and caller.

**💬 Copy-ready Copilot prompt**

```text
Explain the `filterIssues` function as though I am encountering this code for the first time. What inputs does it receive, what does it return, where is it defined, and which part of the application calls it? Reference the relevant source code.
```

**Expected result:** An issues array and filter values, a filtered array, `src/utils/filters.js`, and `SupportPage`.

**Facilitate:** Compare the explanation with the function body and call site.

#### D — Understand user interactions

**Purpose:** Connect an input event to state and visible output.

**💬 Copy-ready Copilot prompt**

```text
When someone types into the Support search field, what happens behind the scenes? Trace the user input through state, filtering logic, and the rendered results. Identify the files involved.
```

**Expected result:** `SearchField` → `IssueFilters` → `SupportPage`'s `updateFilter`/state → `filterIssues` → `IssueList`.

**Facilitate:** Trace callbacks in both directions rather than assuming the input filters the list itself.

#### E — Compare implementations

**Purpose:** Find an existing contrast, not a solution to apply blindly.

**💬 Copy-ready Copilot prompt**

```text
Compare how searching works on the Support page and the Transactions page. Which functions and files are involved, and what differences can you identify in their implementations?
```

**Expected result:** Support's `matchesSearch` checks title/description/ID with case-sensitive `includes`, whereas `filterTransactions` trims and lowercases query and merchant/memo.

**Facilitate:** Open both helpers and discuss the different fields.

#### F — Verify the explanation

**Purpose:** Separate evidence from assumptions.

**💬 Copy-ready Copilot prompt**

```text
Review your previous explanation and identify the specific code that supports each major claim. Separate anything directly verified in the repository from assumptions or uncertain conclusions.
```

**Expected result:** Specific paths and code references, including explicit uncertainty.

**Facilitate:** Open one cited location and challenge a claim not supported there.

#### G — Investigate tests

**Purpose:** Understand evidence and its limits.

**💬 Copy-ready Copilot prompt**

```text
Locate the tests related to the Support page's filtering behavior. Explain what they verify, how they can be run, and what behavior the existing tests may not cover.
```

**Expected result:** `src/utils/filters.test.js`, `npm test`, and the missing case-insensitivity coverage. These are helper tests, not browser tests.

**Facilitate:** Match one test to a behavior and identify an untested scenario.

#### H — Determine what matters next

**Purpose:** Practice prioritizing gaps.

**💬 Copy-ready Copilot prompt**

```text
Based on our investigation so far, what are the three most useful questions I should investigate next to better understand this application? Explain why each question matters.
```

**Expected result:** Three contextual questions with reasons, not claims that uninspected behavior is known.

**Facilitate:** Let learners choose one and explain why it matters.

---

**Previous:** [Before the Workshop](00-BEFORE-THE-WORKSHOP.md) · **Next:** [Demo 02: Plan](02-DEMO-02-PLAN.md)
