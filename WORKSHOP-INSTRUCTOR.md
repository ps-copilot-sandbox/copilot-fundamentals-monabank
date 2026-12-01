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

Prepare and rehearse in advance; do not make participants install everything during the three-minute setup overview. Ask them to prepare Git, Node.js, the repository, and the GitHub Copilot App beforehand where practical. They need Copilot access and, for installation, network access to the npm registry. Mona Bank needs no database, API key, or banking account.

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
7. Rehearse the full sequence and prepare screenshots of a repository map, a source-verified flow, and the successful search improvement. These are rehearsal artifacts, not pre-existing results. Confirm Copilot access, response times, setup, and the timing against the current slides. Allow approximately five minutes for the initial slides within the 50-minute section, leaving 45 minutes for the demonstration and activities. If any printed slide duration conflicts, flag it for review; do not silently change the presentation.

---

## Demo 01 — Understand and explore

**Goal:** teach a repeatable way to investigate an unfamiliar repository with Copilot, verify its explanations, and only then make a small supervised improvement. Mona Bank is the default example; with another suitable repository, substitute its setup, entry point, one observable feature, evidence, and a comparably small improvement.

### Section 02 timing — 50 minutes total

The initial slides take approximately **5 minutes**, leaving **45 minutes** for the demo, learner activities, and buffer. All activity headings below use elapsed time from the start of Section 02, not from the start of the demo.

| Section elapsed | Demo elapsed | Activity | Slide / focus |
| --- | --- | --- | --- |
| 0–5 | — | Initial instructional slides | Interaction styles, conversation, and better requests |
| 5–8 | 0–3 | Get the project and show setup | Preparation walkthrough |
| 8–11 | 3–6 | Tour Mona Bank | Browser behavior |
| 11–14 | 6–9 | Orient in an unfamiliar repository | Purpose, structure, and evidence |
| 14–20 | 9–15 | Live repository-mapping prompt | Slide 15: Demo 01 — Understand the Starter |
| 20–23 | 15–18 | Validate the map in source | Slide 15: read-only verification |
| 23–33 | 18–28 | Independent worksheet investigation | Read-only practice |
| 33–36 | 28–31 | Discuss findings and Checkpoint 01 | Slide 16: I Understand the Code |
| 36–46 | 31–41 | First supervised improvement | Slide 17: case-insensitive Support search |
| 46–50 | 41–45 | Questions, troubleshooting, and buffer | Recovery and next steps |

These are delivery targets, not rehearsed timings. Cover the existing Section 02 slides on interaction styles, conversational collaboration, and better requests in the first five minutes, then reinforce those concepts during the demo. Slide 15 is read-only, Slide 16 checks understanding, and the first code change belongs to Slide 17. Compare the table with the actual deck during rehearsal; any different printed duration requires review. This guide does not change the presentation or later demonstration objectives.

### 0–5 min — Initial instructional slides

**Timing:** Approximately 5 minutes within the 50-minute Section 02; this is before the 45-minute demo.

**Objective:** introduce interaction styles, conversational collaboration, and the ingredients of an effective request.

**Say:** “Choose an interaction style that fits your goal, give Copilot useful context and a clear task, and refine the conversation with focused follow-up questions. We will verify its answers before asking it to change anything.”

**Show / Do:** Present the existing introductory Section 02 slides covering these concepts. Transition to the prepared repository before beginning Slide 15; do not add another slide segment later.

**Copy-ready prompt or command:** No prompt or command is needed for this introduction; the live prompt appears in the repository-mapping activity.

**Expected result:** Learners understand that a conversation can begin read-only and become a supervised implementation only after review.

**Learner participation:** Invite learners to identify one detail that would make a request clearer, such as context or a desired output.

**Verification:** Ask: “What can you do when Copilot's first answer is unclear?” Look for a focused follow-up and verification.

**Troubleshooting / fallback:** If slides take longer than expected, keep the section within 50 minutes by shortening examples or buffer, rather than silently extending it; note any timing mismatch for review.

**Optional screenshot:** An introductory slide that illustrates conversational collaboration, if useful in rehearsal.

### 5–8 min — Get the project

**Timing:** 3 minutes; environment setup is completed before class.

**Objective:** recognize how to obtain, prepare, and open the same project in a browser and Copilot.

**Say:** “A clone includes Git history and supports branches, diffs, and checkpoints, which are useful when we change code. A ZIP is a snapshot without that history; it is fine for reading, but we would need to initialize Git or obtain a clone to use Git checkpoints. Today I'll show the workflow rather than wait for a fresh installation.”

**Show / Do:** Open the public repository, its README, and **Code** menu. Point to clone and **Download ZIP**. In the prepared clone's terminal, show the current directory and versions; point to the install, test, build, and dev commands in the README. Show the running browser tab, then open the same folder in the GitHub Copilot App and identify its repository/file view and conversation. UI labels can vary by version.

**Copy-ready command:** Show the commands in **Before the workshop**; the live check can be:

```bash
node --version
npm --version
```

**Expected result:** Participants see where to obtain the project and that a prepared local clone can run the app and be inspected in Copilot. Vite prints a local address; the baseline test suite and build were checked during preparation.

**Learner participation:** Follow along in the README; note whether your local folder and Copilot are ready. No one needs to install during this window.

**Verification:** Ask: “What does a clone give us that a ZIP does not, and which local folder should Copilot open?” A correct answer mentions Git history/checkpoints and the folder containing `package.json`.

**Troubleshooting / fallback:** If a participant cannot install or run the app, have them follow the instructor's shared browser and source; pair them with a working participant for the worksheet. Resolve Node, network, or permissions after the session or during buffer. If Copilot opens the wrong folder, select the folder containing `package.json` and confirm it can read `src/App.jsx`; do not assume GitHub URL access means the local folder is open.

**Optional screenshot:** GitHub **Code** menu and the README commands.

### 8–11 min — Tour the application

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

### 11–14 min — Orient before prompting

**Timing:** 3 minutes.

**Objective:** practice the initial questions experienced developers ask and relate interaction styles to the task.

**Say:** “Before asking for a solution, orient yourself: **purpose**—what does it do? **Technology**—what languages and frameworks? **Project instructions**—what does the README say? **Dependencies and scripts**—what does `package.json` tell us? **Entry point**—where does execution begin? **Structure**—where is important logic? **Data flow**—where does information originate and reach the screen? **Verification**—where are the tests and how can we check claims?” Finding the entry point and tracing one feature is more useful than trying to understand every file at once.

**Show / Do:** Open `README.md`, `package.json`, `index.html`, `src/main.jsx`, and the `src/` tree. Point out JavaScript/JSX, React, Vite, CSS, and Vitest; `data/`, `pages/`, `components/`, and `utils/`; and adjacent `*.test.js` files. Briefly contrast a conversational, read-only investigation with an implementation request: choose an interaction style that matches the task, and make the boundary explicit.

**Copy-ready command:** In a terminal at the repository root, `npm test` runs the baseline tests; point to it without spending this window rerunning installation.

**Expected result:** Learners see evidence for the stack, scripts, entry chain, and test locations rather than relying on a guess.

**Learner participation:** Pick one question from the list and point to a file likely to answer it.

**Verification:** Ask why starting with `index.html` and one feature is more manageable than asking Copilot to explain all files.

**Troubleshooting / fallback:** If file navigation is unfamiliar, use the repository tree or a file-name search and read the files together. Do not mistake `package.json` scripts or imports for proof of runtime behavior without following them.

**Optional screenshot:** Repository tree beside `package.json` and `index.html`.

### 14–20 min — Live repository map (Slide 15)

**Timing:** 6 minutes; strictly read-only.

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

**Troubleshooting / fallback:** If Copilot cannot access the intended repository, confirm the local folder and access, then ask it to open `src/App.jsx`; do not paste private material into another service. If it is slow, use a previously rehearsed map or the reference below, clearly label it as a fallback, and continue; reserve troubleshooting for 46–50. If no file references appear, use follow-up F; if a claim is wrong, correct it with the source and ask Copilot to revise.

**Optional screenshot:** The repository map returned during rehearsal, with its referenced paths visible.

#### Verified Mona Bank reference for the instructor

- **Startup:** `index.html` contains `#root` and loads `src/main.jsx`; `main.jsx` imports styles and renders `App` through React `createRoot`. `src/App.jsx` determines the current page from the URL hash, listens for hash changes, and renders the selected page.
- **Cases:** `src/data/issue-seed.json` is imported by `App.jsx` as `issueSeed`; `const [issues] = useState(issueSeed)` holds the list and passes it to `SupportPage` and `DashboardPage`. No status setter is present.
- **Filtering:** `src/pages/SupportPage.jsx` owns filter state and calls `filterIssues(issues, filters)` to produce `visibleIssues`. `src/utils/filters.js` defines `filterIssues`, `matchesSearch`, and `matchesField`; the current search uses case-sensitive `includes` on title, description, and ID, while the other filters require exact values or `All`.
- **Display and interaction:** `SupportPage` passes filters and `updateFilter` to `IssueFilters`; `IssueFilters` passes the query to `SearchField`, whose input change sends the new value back through `onChange`. The parent updates state, React renders again, and the page passes `visibleIssues` to `IssueList`, which displays `IssueCard` items or an empty state. Selecting a card stores its ID and shows the read-only `IssueDetail`.
- **Tests and contrast:** `src/utils/filters.test.js` tests empty and matching searches, fields, combinations, and non-mutation; it does not establish case-insensitive search. `src/utils/transactions.js` defines `filterTransactions`, called from `src/pages/TransactionsPage.jsx`; transaction search trims and lowercases its query and compares lowercased merchant/memo fields. These are different workflows, not a shared Support search helper.

### 20–23 min — Validate the map

**Timing:** 3 minutes.

**Objective:** verify claims in source and distinguish observed code from Copilot assumptions.

**Say:** “A plausible explanation is a starting point. Let's follow one claim from the original data to the visible list and check the code ourselves.”

**Show / Do:** Open `index.html` → `src/main.jsx` → `src/App.jsx`; identify the JSON import and `issues` passed to `SupportPage`. Open `src/pages/SupportPage.jsx`, locate `filterIssues(issues, filters)` and the `IssueList` prop. Open `src/utils/filters.js` for the definition, then `src/components/IssueList.jsx` and `IssueCard.jsx` for rendering. Follow the input callback through `SearchField` and `IssueFilters` if time allows.

**Copy-ready prompt:** If evidence is missing, use follow-up F in the library below; no code changes are permitted.

**Expected result:** Learners can point to at least one source-backed link in the chain, identify `filterIssues`' definition and call, and recognize that the list receives already-filtered cases.

**Learner participation:** Choose a claim from the map, open its path, and identify the code that supports or contradicts it.

**Verification:** Ask: “Where are cases first imported, where are they filtered, and which component displays them?” Accept a correct explanation without requiring exact filename memorization.

**Troubleshooting / fallback:** If a map invents a relationship, show the actual import or call and ask Copilot to correct the explanation. If it cannot access a file, inspect it directly in the local repository; use the verified reference, not an invented answer.

**Optional screenshot:** The verified chain with a function definition and call visible.

### 23–33 min — Independent investigation

**Timing:** 10 minutes.

**Objective:** practice choosing focused questions, following up, and verifying evidence.

**Say:** “Use the worksheet as a menu, not a checklist. Choose two or three questions about a feature you care about, follow up on one answer, and check at least one claim in the source.”

**Show / Do:** Open [10 Questions to Understand Any Repository with Copilot](workshop/REPOSITORY-INVESTIGATION.md); demonstrate replacing a placeholder such as `[feature]` with `Support case search`. Keep the exercise read-only and give a two-minute warning.

**Copy-ready prompt:** Learners copy two or three worksheet prompts; for example, question 5 with `[feature]` replaced by `Support case search`.

**Expected result:** Each learner has a discovery, one follow-up question, and a source location or other evidence to share; responses will differ.

**Learner participation:** Investigate independently or pair with someone; verify a claim in a file, note any uncertainty, and complete the short reflection.

**Verification:** Circulate and ask learners to show a path and the code supporting a claim. A useful explanation links behavior to evidence, not just a pasted response.

**Troubleshooting / fallback:** If Copilot is unavailable, pair up or use the shared source and verified reference. If a learner falls behind, choose only one worksheet question, ask one follow-up verbally, and verify one claim with a partner; preserve the share-out at section minute 33.

**Optional screenshot:** A learner's source-verified explanation, with permission and no personal data.

### 33–36 min — Share and Checkpoint 01 (Slide 16)

**Timing:** 3 minutes.

**Objective:** check understanding, not memorization or code changes.

**Say:** “Share what you discovered and how you checked it. We care about the relationship between the pieces more than recalling exact filenames.”

**Show / Do:** Invite one or two brief discoveries, then show Slide 16. Confirm learners can explain Mona Bank's purpose, identify its entry point, locate the Support files and filtering, describe case data flow, and ask a useful follow-up. No edits at this checkpoint.

**Copy-ready prompt:** As an example follow-up, ask: `Where is filterIssues defined and where is it called?`

**Expected result:** Learners can describe fictional banking, `index.html` → `main.jsx` → `App`, and seed data → page/filter helper → list/cards in their own words, with a way to locate the relevant code.

**Learner participation:** Share one finding and its evidence, or give a verbal answer with a partner.

**Verification:** Ask two or three: “What does Mona Bank do, and where would you start looking at how it starts?” “How does a support case get from sample data to the screen, and where is it filtered?” “What follow-up would help verify a claim you are unsure about?” Look for reasoning and a verification strategy, not memorized paths.

**Troubleshooting / fallback:** If the chain is unclear, trace one link together using the instructor reference. If time is tight, take one answer aloud and have participants identify the remaining links with a partner.

**Optional screenshot:** Slide 16 and the source path used to support a learner's answer.

### 36–46 min — First supervised improvement (Slide 17)

**Timing:** 10 minutes. **First we understand the code. Then we make a small, reviewed change.**

**Objective:** demonstrate proposal, human review, implementation, and verification of one bounded behavior.

**Say:** “The Support search currently treats capitalization as significant. We will first ask for a plan without edits, review it, then explicitly ask Copilot to proceed. Whatever approval controls your environment uses, we are responsible for reviewing the plan and the resulting changes.”

**Show / Do:** In Support, clear all filters and search `refund`, then `Refund`: the baseline shows one case, then none. Show Slide 17. Submit prompt 1 below; review before proceeding. Check the proposal targets `matchesSearch` in `src/utils/filters.js`, compares query and title/description/ID without changing displayed text, preserves empty search and category/priority/status filtering, and suggests focused tests. Reject unrelated changes, status editing, or a broad rewrite. Inspect the actual source if the proposed approach is unclear. Only after reviewing it, send prompt 2; then inspect the diff.

**Copy-ready prompt 1 — propose; do not edit:**

```text
In the Mona Bank Support page, searching for `refund` finds a case, but searching for `Refund` does not. I want the search to be case-insensitive while preserving the existing UI, layout, and other filtering behavior. Inspect the current implementation, identify the smallest appropriate change, explain which files and tests would be affected, and propose an implementation plan. Do not modify any files yet. Wait for my approval.
```

**Copy-ready prompt 2 — implement only after review:**

```text
Proceed with the reviewed case-insensitive Support search improvement. Keep the change focused, preserve the existing category, priority, and status filters, and avoid modifying unrelated application behavior. Add or adjust focused tests where appropriate. When finished, explain the changes and show how I can verify them.
```

**Expected result:** After a successful implementation, both `refund` and `Refund` show the same case, while the UI and other filters retain their behavior. The exact diff and Copilot response depend on the session; these outcomes require live rehearsal. Status remains read-only and belongs to later demonstrations.

**Learner participation:** Before approving, propose one risk or test; after implementation, review a changed line and compare the two searches. Participants may follow the instructor if they are not ready to edit.

**Verification:** Inspect the diff, including `src/utils/filters.js` and any focused tests in `src/utils/filters.test.js`; look for normalization of both sides, unchanged original display strings, and no unrelated UI or status edits. With all filters reset, check `refund` and `Refund` yield the same `SUP-1039`; try `sup-1041`, an empty query, and a nonmatching query. With `refund`, set category to `Refunds`, priority to `Medium`, and status to `Open`: the case remains; change status filter to `Resolved`: it disappears. Reset filters. Run:

```bash
git diff --stat
git diff
npm test
```

Review any untracked files with `git status --short` as well; `git diff` alone does not display them. The baseline's existing tests can pass without checking case-insensitive matching, so verify the new focused tests cover mixed-case title, description and ID as well as existing filter combinations and empty search. Run `npm run build` if time permits or immediately after the session. A `demo-01` commit/tag is an optional later checkpoint for continuing the subsequent demos; create it only after review, with the instructor's normal Git workflow.

**Troubleshooting / fallback:** If Copilot proposes edits before approval, do not accept them; inspect the workspace and return to the plan. If a test fails, read the failure, inspect the diff, and ask Copilot to explain it before deciding on a focused correction; do not claim success or disable tests. If time runs out, show a rehearsed diff or describe the intended verification without claiming it was performed. To restart, use a fresh clone of the tagged baseline as described under **Checkpoints and restoring**; preserve the current work first.

**Optional screenshot:** Both search terms returning the same case and the reviewed diff or passing test result after a successful rehearsal.

### 46–50 min — Questions and buffer

**Timing:** 4 minutes.

**Objective:** resolve issues and reinforce the reusable investigation-and-verification method.

**Say:** “Start with purpose and entry point, trace one feature, ask focused follow-ups, verify in source, and only then propose a small change.”

**Show / Do:** Return to a question from the worksheet or an unresolved setup/test issue. If the demo ran long, use this window to finish review or verification without moving the later demonstrations into this section. Identify a next action for any unresolved issue.

**Copy-ready prompt:** Use follow-up H below to identify next questions, or run `npm test` if the change still needs verification.

**Expected result:** Learners leave with a repeatable approach; incomplete setup or verification is explicitly identified rather than presented as successful.

**Learner participation:** Ask one question, share one verification technique, or identify what they will investigate next.

**Verification:** Ask: “What would you do if Copilot's explanation conflicts with the code?” Expect checking the relevant source and asking Copilot to correct its claim.

**Troubleshooting / fallback:** Pair blocked learners for the next activity, record issues for later help, and use a fresh baseline clone if necessary. Do not erase work to recover time.

**Optional screenshot:** A verified explanation or successful test result only if actually produced.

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

## Demo 02 — Plan an improvement

**Goal:** learners ask Copilot (for example in plan mode) for an implementation plan **without changing code**, then review it.

**Feature to plan:** let users change the status of an existing support case.

A good plan should cover:

1. **Relevant files:** `App.jsx` (owns `issues` state, currently read-only: `const [issues] = useState(issueSeed)`), `utils/issues.js` (issue helpers), `SupportPage.jsx`, `IssueDetail.jsx` (read-only drawer), and `IssueCard.jsx`.
2. **Allowed statuses:** the seed data uses `Open`, `In Progress`, and `Resolved`. Decide whether those are the only allowed values and where the list should live.
3. **State updates:** the update should return a new array instead of changing the existing one, so React re-renders and the sidebar count and dashboard stay in sync.
4. **Preserving behavior:** filters, search, summaries, and the open-case badge must keep working. A case that no longer matches the active status filter should disappear from the list.
5. **Acceptance criteria:** for example, "Changing SUP-1042 to Resolved updates its badge, the Resolved total, and the sidebar count. All other cases are unchanged."
6. **Tests to write:** see Demo 04.

Encourage learners to challenge the plan. For example: What happens with an unknown ID? An invalid status? Should the change persist after reload? (In the baseline, no. Data resets on reload.)

**Checkpoint:** save the approved plan, for example as `docs/status-update-plan.md`, and tag `demo-02`.

---

## Demo 03 — Delegate and implement

**Goal:** learners hand the approved plan to a Copilot agent and review what it changes.

The expected result is something like `updateIssueStatus(id, nextStatus)`. It is a pure helper in `src/utils/issues.js` that returns a new list in which only the matching issue's `status` changes. Expect these pieces:

- `App.jsx` gets a setter for `issues` and passes an update callback down to `SupportPage`.
- `IssueDetail.jsx` gets a labeled control (for example a `<select>` or segmented buttons) to choose the new status.
- The sidebar count, the support stats, and the dashboard's support insight all update automatically because they read the same state.

Review with learners:

- Is the diff small and easy to follow?
- Are other issues' fields (title, priority, dates) untouched?
- Does the control have an accessible label and work with the keyboard?
- Did the agent add anything that wasn't in the plan?

**Checkpoint:** commit and tag `demo-03`.

---

## Demo 04 — Verify and take home

**Goal:** learners review the change, add tests, explore edge cases, and update documentation.

Baseline tests live next to the code they test (`src/utils/*.test.js`) and run with `npm test`. Run them in watch mode during the demo with `npm run test:watch`.

### Tests to write during the demo

- A valid status change updates only the selected issue.
- An unknown issue ID leaves the list unchanged (and doesn't throw).
- Unrelated issues and other fields of the updated issue are preserved.
- The original array is not mutated.
- An invalid status is rejected or ignored, depending on what the plan decided.
- Search and filter regression checks, including case-insensitive search from Demo 01.

### Documentation updates

- Describe the new status control in `README.md`.
- Optionally add a short "How to change a case's status" section or a CHANGELOG entry.

**Checkpoint:** run `npm test` and `npm run build`, then commit and tag `demo-04`.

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
