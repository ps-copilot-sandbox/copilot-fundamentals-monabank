# Mona Bank — Workshop Instructor Guide

This guide is for instructors running the four-hour **GitHub Copilot Fundamentals** workshop. Learners don't need it, and the app runs without it.

The baseline app is intentionally complete and polished, with **three gaps reserved for the demos**. Do not fill these gaps before the workshop.

| Reserved gap | Where it lives | Used in |
| --- | --- | --- |
| Issue search is case-sensitive | `src/utils/filters.js` → `matchesSearch` | Demo 01 |
| Issue status cannot be changed | `src/App.jsx`, `src/utils/issues.js`, `src/components/IssueDetail.jsx` | Demos 02–03 |
| No tests for status updates | `src/utils/*.test.js` | Demo 04 |

---

## Before the workshop

Prepare and rehearse in advance; do not make participants install everything during the four-minute setup overview. Ask them to prepare Git, Node.js, the repository, and the GitHub Copilot App beforehand where practical. They need Copilot access and, for installation, network access to the npm registry. Mona Bank needs no database, API key, or banking account.

1. Open the public [Mona Bank repository](https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank). From a parent directory where `mona-bank-baseline` does not already exist, clone it and check the tools:

   ```bash
   git clone https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank.git mona-bank-baseline
   cd mona-bank-baseline
   git --version
   node --version
   npm --version
   ```

   The project's `package.json` declares Node `>=20.19`, but its locked Vitest version requires Node `^22.12.0 || ^24.0.0 || >=26.0.0`. Use Node 24 for the workshop, or another version satisfying the locked tools. Verify this again if the lockfile changes.
2. In this disposable workshop clone, install the locked dependencies, run the baseline tests and production build, and start Vite:

   ```bash
   npm ci
   npm test
   npm run build
   npm run dev
   ```

   `npm ci` replaces the clone's `node_modules`. Expect the baseline's 26 unit tests to pass and the build to complete. Keep the dev server running and open its printed local URL, normally http://localhost:5173. If that port is in use, use the URL Vite actually prints. Stop the server with `Ctrl+C` when finished.
3. Open this **same local folder** in the GitHub Copilot App, confirm Copilot can inspect its files, and open the [participant worksheet](workshop/REPOSITORY-INVESTIGATION.md). Verify your screen sharing shows both browser and source. If demonstrating from a ZIP, use GitHub's **Code → Download ZIP**, extract it, and open the extracted folder; explain that it has no Git history or ready-made Git checkpoints.
4. On **Support**, set category, priority, and status to their **All** options: `refund` should show one case; `Refund` should show none. Open a case to verify that its status is displayed but cannot be edited. The app is fictional; never use real financial or customer information.
5. After confirming this is the intended clean starting revision, record a local recovery point:

   ```bash
   git status --short
   git rev-parse HEAD
   git tag baseline
   ```

   `git status --short` should be empty; stop and inspect any changes before tagging. If `baseline` already exists, inspect it with `git show --no-patch baseline` rather than moving it. Do not assume the public repository's latest commit will always be the same baseline.
6. Stop the reference clone's server with `Ctrl+C`. Keep that clone pristine and create a separate delivery clone using **Checkpoints and restoring**. In the new delivery folder run `npm ci`, `npm test`, `npm run build`, and `npm run dev`. Open the URL printed by this server and open **this delivery folder** in Copilot; use this same clone for the live improvement. Recheck the two Support searches and the read-only status there.
7. Rehearse the full sequence and prepare screenshots of a repository map, a source-verified flow, and the successful search improvement. These are rehearsal artifacts, not pre-existing results. Confirm Copilot access, response times, setup, and timing: the 50-minute section allows five minutes for introductory slides, 35 minutes for Demo 01, and ten minutes for the checkpoint and improvement. Flag the Slide 14 duration mismatch described below for later presentation review.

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

These are delivery targets, not rehearsed timings. **Slide 14 currently labels the live demonstration as 18 minutes.** This guide's expanded 35-minute instructional block includes setup, application and repository orientation, live Copilot exploration, source verification, and independent practice; its live mapping prompt is scheduled for seven minutes. The slide label and this allocation do not match: flag the mismatch for later PowerPoint review. Do not edit the presentation here.

The Slide 16 change is only case-insensitive Support search, not status editing. Later, **Demo 02 (Slide 23)** plans support-case status editing, **Demo 03 (Slide 30)** implements the reviewed plan, and **Demo 04 (Slide 35)** reviews, tests, and documents it.

**Ask — this section:** explore existing code, ask questions and follow up, understand a small problem, review a simple suggestion, then apply and confirm the improvement. No formal implementation plan, acceptance-criteria document, or risk assessment is required for this small change.

**Plan — next section:** scope a larger feature, identify affected components and files, develop a structured implementation approach, define acceptance criteria and validation steps, and review the plan before implementation. Build then delegates that reviewed plan to an agent; Verify thoroughly tests, reviews, and documents the result. Those later stages are not part of this supervised search exercise.

### 0–5 min — Initial instructional slides (Slides 10–13)

**Timing:** 5 minutes within the 50-minute Section 02.

**Objective:** introduce interaction styles, conversational collaboration, and the ingredients of an effective request.

**Say:** “Choose an interaction style that fits your goal, give Copilot useful context and a clear task, and refine the conversation with focused follow-up questions. We will verify its answers before asking it to change anything.”

**Show / Do:** Present Slides 10–13 covering these concepts. Transition to the prepared repository and Slide 14; do not add another slide segment later.

**Copy-ready prompt or command:** No prompt or command is needed for this introduction; the live prompt appears in the repository-mapping activity.

**Expected result:** Learners understand that a conversation can begin read-only and become a supervised implementation only after review.

**Learner participation:** Invite learners to identify one detail that would make a request clearer, such as context or a desired output.

**Verification:** Ask: “What can you do when Copilot's first answer is unclear?” Look for a focused follow-up and verification.

**Troubleshooting / fallback:** If slides take longer than expected, shorten examples within the existing schedule rather than silently extending the section. Record any timing mismatch for review; there is no separate buffer.

**Optional screenshot:** An introductory slide that illustrates conversational collaboration, if useful in rehearsal.

### 5–9 min — Get the project (Slide 14)

**Timing:** 4 minutes; environment setup is completed before class.

**Objective:** recognize how to obtain, prepare, and open the same project in a browser and Copilot.

**Say:** “A clone includes Git history and supports branches, diffs, and checkpoints, which are useful when we change code. A ZIP is a snapshot without that history; it is fine for reading, but we would need to initialize Git or obtain a clone to use Git checkpoints. Today I'll show the workflow rather than wait for a fresh installation.”

**Show / Do:** Open the public [Mona Bank repository](https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank), its README, and **Code** menu. Point to clone and **Download ZIP**. Show the local repository tree, including `src/`, `public/`, and `package.json`. In the prepared delivery clone's terminal, show the current directory and versions; point to the install, test, build, and dev commands in the README. Show the running browser tab, then open the same folder in the GitHub Copilot App and identify its repository/file view and conversation. UI labels can vary by version.

**Copy-ready command:** Show the commands in **Before the workshop**; the live check can be:

```bash
node --version
npm --version
```

**Expected result:** Participants see where to obtain the project and that a prepared local clone can run the app and be inspected in Copilot. Vite prints a local address; the baseline test suite and build were checked during preparation.

**Learner participation:** Follow along in the README; note whether your local folder and Copilot are ready. No one needs to install during this window.

**Verification:** Ask: “What does a clone give us that a ZIP does not, and which local folder should Copilot open?” A correct answer mentions Git history/checkpoints and the folder containing `package.json`.

**Troubleshooting / fallback:** If a participant cannot install or run the app, have them follow the instructor's shared browser and source; pair them with a working participant for the worksheet. Resolve Node, network, or permissions after the session or while others continue. If Copilot opens the wrong folder, select the folder containing `package.json` and confirm it can read `src/App.jsx`; do not assume GitHub URL access means the local folder is open.

**Optional screenshot:** GitHub **Code** menu and the README commands.

### 9–12 min — Tour the application (Slide 14)

**Timing:** 3 minutes.

**Objective:** connect the visible application to the source investigation that follows.

**Say:** “The browser tells us what the app does; Copilot helps us investigate how the source produces it. We will verify its explanations ourselves. All money, accounts, cards, and support cases here are simulated.”

**Show / Do:** In the running app click **Dashboard** (balances, cash flow, insights), **Transactions** (transaction list and filters), **Accounts & Cards** (accounts and simulated card controls), then **Support** (case list, search and filters). Open a case to show its read-only details and close it. Leave Support visible; this is the workshop's primary scenario.

**Copy-ready command:** No command or Copilot prompt is needed; use the local URL printed by `npm run dev`.

**Expected result:** Learners can distinguish four areas and see a Support case, its status, and the search/filter controls. No money moves and no real service is contacted.

**Learner participation:** Follow the tour in their own browser or on the shared screen; describe one observable Support behavior.

**Verification:** Ask: “Which tool shows the running behavior, and which will help us investigate its implementation?” Listen for browser versus Copilot/source.

**Troubleshooting / fallback:** Use the shared browser if a local server is unavailable; if the address fails, use Vite's printed URL and confirm the server is still running. A rehearsed screenshot may substitute if the instructor's app is unavailable; state that it is not a live result.

**Optional screenshot:** Support list with a case detail open.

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

**Optional screenshot:** Repository tree beside `package.json` and `index.html`.

### 17–24 min — Live repository map (Slide 14)

**Timing:** 7 minutes; strictly read-only.

**Objective:** model a useful request and an iterative conversation, not a one-shot answer.

**Say:** “We are asking for orientation, not a code change. The request names the task and our beginner context, identifies one workflow, requests paths and function names as evidence, and constrains Copilot to read-only work. We'll review the answer and ask focused follow-ups.”

**Show / Do:** In the GitHub Copilot App confirm the local Mona Bank folder is the active context. Paste the official prompt below into a conversation. Show how Copilot approaches the repository and read the answer selectively; do not accept or request edits. Choose at most one follow-up from the library below if time permits.

**Copy-ready prompt — official opening prompt:**

```text
I'm new to this repository and have no prior knowledge of how it works. Act as an experienced developer helping me understand an unfamiliar codebase before making any changes. First, explain in simple terms what this application does, how it starts, and how its main components are organized. Then create a concise repository map showing the most important files, their responsibilities, and how they connect. Focus on one specific workflow: how support cases are loaded, filtered, and displayed on the Support page. Trace that workflow from the original data source through the relevant functions and components to what the user sees on screen. Reference actual file paths and function names so I can verify your explanation myself, and explain where important functions are defined and called. Avoid unnecessary technical jargon, clearly identify anything you're uncertain about, and finish by suggesting two useful follow-up questions that would deepen my understanding. Do not modify any code or implement improvements; this exercise is strictly about understanding the existing repository.
```

**Expected result:** A useful answer identifies purpose, stack, startup, major directories, and a connected Support data flow with actual paths, definitions, and callers; it marks uncertainty and suggests two follow-ups. See the verified reference below. This is the target, not a promised Copilot response.

**Learner participation:** Listen for one specific claim and one path they can check. Suggest a concise follow-up, such as “Where is `filterIssues` called?”

**Verification:** A vague tree with no responsibilities, an invented backend/API, missing paths, unsupported claims, or an instruction to edit files is inadequate. Ask Copilot to cite the relevant source, open it, and compare. If an answer is too broad, narrow to the Support flow or a single function; ask for plain-language clarification. Treat confidence as a claim, not proof.

**Troubleshooting / fallback:** If Copilot cannot access the intended repository, confirm the local folder and access, then ask it to open `src/App.jsx`; do not paste private material into another service. If it is slow, use a previously rehearsed map or the reference below, clearly label it as a fallback, and continue within the scheduled time. If no file references appear, use follow-up F; if a claim is wrong, correct it with the source and ask Copilot to revise.

**Optional screenshot:** The repository map returned during rehearsal, with its referenced paths visible.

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

**Copy-ready prompt:** If evidence is missing, use follow-up F in the library below; no code changes are permitted.

**Expected result:** Learners can point to at least one source-backed link in the chain, identify `filterIssues`' definition and call, and recognize that the list receives already-filtered cases.

**Learner participation:** Choose a claim from the map, open its path, and identify the code that supports or contradicts it.

**Verification:** Ask: “Where are cases first imported, where are they filtered, and which component displays them?” Accept a correct explanation without requiring exact filename memorization.

**Troubleshooting / fallback:** If a map invents a relationship, show the actual import or call and ask Copilot to correct the explanation. If it cannot access a file, inspect it directly in the local repository; use the verified reference, not an invented answer.

**Optional screenshot:** The verified chain with a function definition and call visible.

### 29–39 min — Independent investigation (Slide 14)

**Timing:** 10 minutes.

**Objective:** practice choosing focused questions, following up, and verifying evidence.

**Say:** “Use the worksheet as a menu, not a checklist. Choose two or three questions about a feature you care about, follow up on one answer, and check at least one claim in the source.”

**Show / Do:** Open [10 Questions to Understand Any Repository with Copilot](workshop/REPOSITORY-INVESTIGATION.md); demonstrate replacing a placeholder such as `[feature]` with `Support case search`. Keep the exercise read-only and give a two-minute warning.

**Copy-ready prompt:** Learners copy two or three worksheet prompts; for example, question 5 with `[feature]` replaced by `Support case search`.

**Expected result:** Each learner has a discovery, one follow-up question, and a source location or other evidence to share; responses will differ.

**Learner participation:** Choose two or three prompts, ask at least one follow-up, and independently verify a claim in a source file. Note any uncertainty and complete the short reflection; participants with access problems can work alongside a partner.

**Verification:** Circulate and ask learners to show a path and the code supporting a claim. A useful explanation links behavior to evidence, not just a pasted response.

**Troubleshooting / fallback:** If Copilot is unavailable, pair up or use the shared source and verified reference. If a learner falls behind, start with one worksheet question, ask one follow-up verbally, and verify one claim with a partner; mark the remaining investigation as incomplete and preserve the share-out at section minute 39.

**Optional screenshot:** A learner's source-verified explanation, with permission and no personal data.

### 39–40 min — Share and transition (Slide 14)

**Timing:** 1 minute.

**Objective:** connect an independently verified discovery to the checkpoint.

**Say:** “Share one useful thing you learned and the source you checked. We care more about the relationships than memorizing filenames.”

**Show / Do:** Invite one brief observation and point to the source file that supports it. Transition to Slide 15 without modifying code.

**Copy-ready prompt:** If useful, offer this example follow-up: `Where is filterIssues defined and where is it called?`

**Expected result:** Participants hear a claim and its evidence, such as a `filterIssues` call in `SupportPage`.

**Learner participation:** Share a finding or compare it with a partner's.

**Verification:** Ask the speaker how the cited code supports their observation.

**Troubleshooting / fallback:** If no one is ready, show one link in the verified reference above and invite learners to finish checking their own findings later.

**Optional screenshot:** The source path supporting a participant's observation, with permission.

### 40–41 min — Checkpoint 01 (Slide 15)

**Timing:** 1 minute; read-only.

**Objective:** check understanding, not memorization. No code changes occur during Demo 01 or Checkpoint 01.

**Say:** “In your own words: what does Mona Bank do, where does it start, and how does a Support case reach the screen? Point to the filtering logic, tell us how you checked a Copilot claim, and suggest one follow-up question.”

**Show / Do:** Show Slide 15. Ask learners to point to or describe the entry point, relevant Support files, the data flow, and the place where filtering happens. Accept navigation to a file rather than exact filename recall.

**Copy-ready prompt:** For an example of a meaningful follow-up: `Where is filterIssues defined and where is it called?`

**Expected result:** Learners can explain that Mona Bank is a fictional banking app; locate `index.html` → `src/main.jsx` → `src/App.jsx`; and trace `src/data/issue-seed.json` → `App.jsx` → `SupportPage` → `filterIssues` in `src/utils/filters.js` → `IssueList`/`IssueCard`. They can locate these Support files, cite at least one source-verified claim, and formulate a useful follow-up.

**Learner participation:** Respond aloud or point to the relevant files and evidence in a partner's view.

**Verification:** Listen for purpose, startup, data flow, filtering, a checked claim, and a follow-up; assess reasoning and the ability to locate evidence, not filename memorization.

**Troubleshooting / fallback:** If the chain is unclear, point to one link in the verified reference and mark any remaining uncertainty for follow-up. Do not make edits or extend Section 02.

**Optional screenshot:** Slide 15 with a source path used to support an answer.

### 41–50 min — First supervised improvement (Slide 16)

**Timing:** 9 minutes: show the problem (1), ask for help (2), review and apply (3), confirm (2), and complete Checkpoint 01B (1).

**Objective:** complete the required, supervised improvement to make Support-case text search case-insensitive through **Ask → Review → Apply → Confirm**. Work in the prepared delivery clone, not the pristine public starter. Keep this conversational: no formal plan or multi-file implementation exercise. Rehearse the timing and observe the actual results rather than assuming success.

#### Step 1 — Show the problem (41–42 min)

**Timing / objective:** 1 minute to connect the observed behavior to the search logic just investigated.

**Say:** “We traced Support search to `matchesSearch`. Let's first observe a real usability problem: users shouldn't need to guess capitalization to find the same case.”

**Show / Do:**

1. Open the running Mona Bank application at the URL printed by Vite and select **Support**.
2. Clear the query and set category, priority, and status to their **All** options.
3. Enter `refund`: the starter should show one case, `SUP-1039`.
4. Replace it with `Refund`: the starter should show zero cases and the empty state.
5. Explain that the current comparisons in `src/utils/filters.js` are case-sensitive; the two inputs express the same search to a user but yield different results.

**Copy-ready prompt or command:** No Copilot prompt yet; enter `refund` and `Refund` in the Support search field.

**Expected result:** The baseline demonstrates one result versus zero, with the other filters cleared.

**Learner participation:** Repeat the two searches or follow the shared browser; predict which function will need attention.

**Verification:** Confirm the visible result count and case, then point to the case-sensitive `includes` calls in `matchesSearch`.

**Troubleshooting / fallback:** If the counts differ, reset all filters, confirm the intended baseline and running delivery clone, and inspect `matchesSearch`. Do not describe the baseline as verified until observed. If a learner cannot run the app, pair them with someone who can and note any independent verification still outstanding.

#### Step 2 — Ask Copilot for help (42–44 min)

**Timing / objective:** 2 minutes to ask for a small, understandable suggestion without edits.

**Say:** “Describe what you see and ask for help with one small change. We want to understand the suggestion before applying it, not ask for a formal plan.”

**Show / Do:** In the GitHub Copilot App, confirm the delivery clone is active and submit the prompt below. Read the suggested change in `matchesSearch` in `src/utils/filters.js`. Explain why this beginner prompt works: it describes an observable problem and desired outcome, constrains unrelated changes, asks for a small suggestion with an explanation, and keeps the learner responsible for review.

**Copy-ready prompt:**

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

**Copy-ready follow-up:**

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

**Verification:** Confirm the same case appears for both searches, original capitalization remains, and the list and filter behave correctly. Do not infer success from Copilot's explanation or a screenshot.

**Troubleshooting / fallback:** If results differ, reset the filters, confirm Vite is serving the edited clone, and inspect the comparison together. If an existing test fails, read the failure and ask Copilot to explain it; do not disable it or claim success. If the result cannot be confirmed, mark Checkpoint 01B incomplete and preserve the work for follow-up.

**Optional screenshot:** After an actually successful rehearsal, capture both searches returning the same case and the reviewed diff or passing test result.

#### Step 5 — Checkpoint 01B and transition (49–50 min)

**Timing / objective:** 1 minute to confirm the small improvement and naturally introduce the Plan stage. Checkpoint 01B is separate from the read-only Checkpoint 01 on Slide 15.

**Say:** “We just used Copilot to understand unfamiliar code and make a small improvement. That worked because the change was focused and easy to review. But what happens when a request is bigger, touches several files, or introduces new functionality? That's where planning becomes valuable. Let's explore that next.”

**Show / Do:** Point to the reviewed search change and confirmed browser result, then transition to Demo 02's planning activity for support-case status editing. Do not introduce or implement that feature here.

**Copy-ready prompt or command:** No new prompt is needed; use the transition above.

**Expected result:** **One small, reviewed, working improvement through conversational collaboration with Copilot.** Only confirm completion when the result was actually observed.

**Learner participation:** Explain the small change and how they confirmed it; report any unfinished work.

**Verification:** Confirm the suggestion was understood, the diff was reviewed, and both searches and a filter were checked. If tests were skipped, say so; do not equate a skipped test run with a passing one.

**Troubleshooting / fallback:** If implementation or verification is incomplete, say so and record the next action without extending the 50-minute section. Preserve the work before any recovery; do not erase it to meet the schedule.

**Optional screenshot:** Capture the completed checkpoint only after the actual change and verification succeed.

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

The commit and tag are local unless deliberately shared. To restore the original starter without overwriting work, create a **new clone** from the pristine clone's verified `baseline` tag as described in [Checkpoints and restoring](#checkpoints-and-restoring); keep the delivery clone and its uncommitted work. A ZIP has no Git history or tags: retain an untouched extracted copy and make a separate working copy instead.

### Follow-up prompt library

Select follow-ups according to the time available; do **not** run all eight live. Use them conversationally after the opening prompt, adjusting the repository context where appropriate.

#### A — Understand the entry point

```text
Walk me through what happens when this application starts. Begin at its entry point and explain how the main application and its pages are initialized. Reference the actual files involved.
```

**Purpose / expected answer:** Practice following startup; expect `index.html`, `src/main.jsx`, and `src/App.jsx`, including hash-based page selection. **Facilitate:** Open the script tag and the `createRoot` call together.

#### B — Trace a feature

```text
Focus only on the Support page. Trace how support cases move from their original data source through filtering to the components that display them. Show the important functions and where they are called.
```

**Purpose / expected answer:** Connect data, functions, and display; expect the JSON → `App` → `SupportPage` → `filterIssues` → `IssueList`/`IssueCard` chain. **Facilitate:** Have a learner find one import and one call.

#### C — Understand a function

```text
Explain the `filterIssues` function as though I am encountering this code for the first time. What inputs does it receive, what does it return, where is it defined, and which part of the application calls it? Reference the relevant source code.
```

**Purpose / expected answer:** Learn to inspect inputs, output, definition, and caller; expect an issues array and filter values, a filtered array, `src/utils/filters.js`, and `SupportPage`. **Facilitate:** Compare the explanation with the function body and call site.

#### D — Understand user interactions

```text
When someone types into the Support search field, what happens behind the scenes? Trace the user input through state, filtering logic, and the rendered results. Identify the files involved.
```

**Purpose / expected answer:** Connect an input event to state and visible output; expect `SearchField` → `IssueFilters` → `SupportPage`'s `updateFilter`/state → `filterIssues` → `IssueList`. **Facilitate:** Trace callbacks in both directions rather than assuming the input filters the list itself.

#### E — Compare implementations

```text
Compare how searching works on the Support page and the Transactions page. Which functions and files are involved, and what differences can you identify in their implementations?
```

**Purpose / expected answer:** Find an existing contrast, not a solution to apply blindly; Support's `matchesSearch` checks title/description/ID with case-sensitive `includes`, whereas `filterTransactions` trims and lowercases query and merchant/memo. **Facilitate:** Open both helpers and discuss the different fields.

#### F — Verify the explanation

```text
Review your previous explanation and identify the specific code that supports each major claim. Separate anything directly verified in the repository from assumptions or uncertain conclusions.
```

**Purpose / expected answer:** Separate evidence from assumptions; expect specific paths and code references, including explicit uncertainty. **Facilitate:** Open one cited location and challenge a claim not supported there.

#### G — Investigate tests

```text
Locate the tests related to the Support page's filtering behavior. Explain what they verify, how they can be run, and what behavior the existing tests may not cover.
```

**Purpose / expected answer:** Understand evidence and its limits; expect `src/utils/filters.test.js`, `npm test`, and the missing case-insensitivity coverage. These are helper tests, not browser tests. **Facilitate:** Match one test to a behavior and identify an untested scenario.

#### H — Determine what matters next

```text
Based on our investigation so far, what are the three most useful questions I should investigate next to better understand this application? Explain why each question matters.
```

**Purpose / expected answer:** Practice prioritizing gaps; expect three contextual questions with reasons, not claims that uninspected behavior is known. **Facilitate:** Let learners choose one and explain why it matters.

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

**Verify / recovery:** review changes with their owner. With appropriate permission, a local commit and verified tag such as `demo-01` can capture the reviewed search fix; alternatively preserve a separate backup that includes uncommitted files. A tag on `HEAD` alone does not capture uncommitted changes. Follow **Checkpoints and restoring** below; do not reset or overwrite a learner's work. A ZIP has no Git history: confirm the extracted folder manually and keep a separate backup instead of relying on these Git commands. If the fix, plan, or running app is missing, pause and use a prepared separate copy only if it actually exists. **Optional screenshot:** a cleanly identified branch and reviewed starting diff, with personal paths hidden.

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

## Must stay unfinished in the baseline

- `matchesSearch` in `src/utils/filters.js` stays case-sensitive.
- `App.jsx` keeps `const [issues] = useState(issueSeed)` with no setter.
- There is no `updateIssueStatus` function and no status-editing control anywhere.
- No tests for status updates, and no tests that assert case-sensitive search (they would fail after Demo 01).

Everything else, including transaction search, card controls, and charts, is finished and should not need changes during the workshop.

## Checkpoints and restoring

Prefer a new, separate clone over resetting a working directory: this preserves any uncommitted work and gives each delivery a known starting point. From the parent directory of the pristine `mona-bank-baseline` clone prepared above, choose a **new, unused** destination name:

```bash
git clone ./mona-bank-baseline mona-bank-delivery-01
git -C mona-bank-delivery-01 switch -c workshop-delivery baseline
git -C mona-bank-delivery-01 status --short
```

The local `baseline` tag must already exist in the source clone and identify the verified committed baseline. The new clone receives committed history and tags, not uncommitted files or installed dependencies; run `npm ci` in the new clone before use. `git status --short` should be empty. Use another unused directory for each reset or learner. Keep the existing delivery directory until its work has been saved or deliberately discarded.

For a later demo, a committed and locally tagged checkpoint such as `demo-01`, `demo-02`, or `demo-03` can similarly be used as the starting point in a new clone of the repository **containing that tag**. Verify the tag and the work it represents first; tags in one clone do not automatically appear in another. If working from a ZIP, keep a separate untouched extracted copy and make a new copy for each delivery. Never reset, overwrite, or delete a participant's work without their explicit consent.

## Data notes

- All figures are deterministic and calculated from `src/data/transactions.json`, with the "today" date fixed to **Nov 28, 2026** (`STATEMENT_DATE` in `src/data/accounts.js`).
- Several support cases match real entries in the transaction data, for example the duplicate Café Octavia charges on Nov 24, the Pixel & Pine charge on Nov 19, and the $12 service fees. Learners can cross-reference them.
- Transfers between accounts are excluded from income and spending totals (`isTransfer` in `src/utils/finance.js`).
