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
| 41–43 | 16 | A: demonstrate the search problem |
| 43–45 | 16 | B: ask Copilot to propose a solution |
| 45–47 | 16 | C: review and approve implementation |
| 47–49 | 16 | D: inspect and verify the change |
| 49–50 | 16 | E: Checkpoint 01B and recap |

These are delivery targets, not rehearsed timings. **Slide 14 currently labels the live demonstration as 18 minutes.** This guide's expanded 35-minute instructional block includes setup, application and repository orientation, live Copilot exploration, source verification, and independent practice; its live mapping prompt is scheduled for seven minutes. The slide label and this allocation do not match: flag the mismatch for later PowerPoint review. Do not edit the presentation here.

The Slide 16 change is only case-insensitive Support search, not status editing. Later, **Demo 02 (Slide 23)** plans support-case status editing, **Demo 03 (Slide 30)** implements the reviewed plan, and **Demo 04 (Slide 35)** reviews, tests, and documents it.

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

**Timing:** 9 minutes: demonstrate the problem (2), request a proposal (2), review and approve implementation (2), verify (2), and complete Checkpoint 01B (1).

**Objective:** complete the required, supervised improvement to make Support-case text search case-insensitive. **First we understand the code. Then we make a small, reviewed change.** Work in the prepared delivery clone, not the pristine public starter. The result, Copilot's response, and timing must be observed during rehearsal and delivery; none is guaranteed.

#### A — Demonstrate the existing problem (41–43 min)

**Timing / objective:** 2 minutes to connect the observed behavior to the search logic just investigated.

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

#### B — Ask Copilot to propose a solution (43–45 min)

**Timing / objective:** 2 minutes to request a focused plan without edits.

**Say:** “Let's ask for the smallest change and a verification plan before allowing implementation.”

**Show / Do:** In the GitHub Copilot App, confirm the delivery clone is active and submit the prompt below. Read the proposal rather than accepting edits. Expect Copilot to identify `matchesSearch` in `src/utils/filters.js`, its `filterIssues` caller, the Support page, and relevant tests such as `src/utils/filters.test.js`. A focused approach compares normalized search text with normalized title, description, and ID without altering stored or displayed data. It should preserve the existing empty-query and other filter behavior rather than refactor unrelated code.

**Copy-ready prompt:**

```text
We've just explored the Mona Bank repository and traced the Support search functionality. I noticed that searching `refund` finds one support case, while searching `Refund` finds none. I want to make Support-case search case-insensitive. Inspect the existing implementation, identify the smallest appropriate change, and explain which files and functions are involved. Preserve the existing interface, layout, original case-title capitalization, case-ID searching, empty-search behavior, and category, priority, and status filters. Do not modify any files yet. First explain your proposed approach and how we should verify it, then wait for my approval.
```

**Expected result:** A source-backed plan identifies the case-sensitive comparison and focused verification, without making changes. This is the desired response, not an invented Copilot result.

**Learner participation:** Identify the file and one behavior the plan must preserve.

**Verification:** Compare the proposal with `matchesSearch` and the existing tests. Check `git status --short` and `git diff` if needed to ensure the proposal stage stayed read-only.

**Troubleshooting / fallback:** If Copilot lacks repository access, reopen the delivery folder and inspect the source together. If it is slow or omits paths, use the verified reference and ask for the specific file; do not treat an unreviewed proposal as approved. If edits appear early, stop and inspect them without discarding anyone's work.

#### C — Review and approve implementation (45–47 min)

**Timing / objective:** 2 minutes to review the plan, explicitly approve it, and begin the implementation.

**Say:** “A plausible suggestion is not approval. We will check the scope and preserved behavior before asking Copilot to proceed.”

**Show / Do:** Review the proposal against this checklist:

- It fixes the actual case-sensitive comparison, focusing on Support search logic and focused tests.
- Original case data and displayed capitalization remain unchanged; case-ID searching and an empty query continue to work.
- Category, priority, and status filters remain intact; Transactions search, status editing, layout, and other application behavior are untouched.
- The proposed verification includes mixed-case searches and regression checks.

Only after reviewing the proposal, send the approval prompt below. Copilot permission prompts and approval controls vary by environment; the instructor must review the proposal and resulting modifications whether or not a separate approval dialog appears.

**Copy-ready approval prompt:**

```text
Proceed with the reviewed case-insensitive Support search improvement. Make the smallest appropriate code change, preserve all existing filtering behavior, and add or update focused tests where useful. Avoid unrelated refactoring. When finished, summarize the files changed and explain how to verify the result.
```

**Expected result:** Copilot makes a focused change and summarizes the affected files and verification steps; the instructor has not yet declared it successful.

**Learner participation:** Identify one scope or regression risk before the instructor approves; follow the implementation in their own delivery clone or on the shared screen.

**Verification:** Inspect the proposal before approval and, when available, the resulting diff. Look for comparison-only normalization of both query and searched fields, not changes to original case data or unrelated files.

**Troubleshooting / fallback:** If the proposal is broad or unclear, ask Copilot to narrow it before approval. If implementation is still running or requires a permission decision, wait for the actual result rather than assuming success; keep the checkpoint incomplete if it cannot be reviewed in the allotted time.

#### D — Verify the implementation (47–49 min)

**Timing / objective:** 2 minutes to inspect the diff, test the user-visible behavior and a filter, and run automated tests.

**Say:** “The change is not complete because Copilot says it is. We will inspect it and check the behavior ourselves.”

**Show / Do:**

1. Review the code diff and status. Inspect `src/utils/filters.js`, focused tests such as `src/utils/filters.test.js`, and any other changed or untracked files; check that case data and unrelated behavior are untouched.
2. Return to the running application and Support page. With category, priority, and status set to **All**, search `refund`; confirm `SUP-1039` appears. Search `Refund`; confirm the **same case** appears.
3. Clear the query and confirm the full list returns. Set category to `Refunds` and verify the filter still works; then reset it.
4. Run `npm test` and inspect the actual result and failures, if any. The old baseline tests can pass without testing case-insensitivity; review the new focused tests for mixed-case title, description, and ID, empty search, and existing filter combinations.

If time permits after these checks, try `sup-1041` and a nonmatching query. With `refund`, category `Refunds`, priority `Medium`, and status `Open`, the case should remain; changing the status filter to `Resolved` should remove it. Reset filters afterwards.

**Copy-ready commands** from the delivery clone:

```bash
git status --short
git diff --stat
git diff
git diff --cached
npm test
```

`git diff` does not show untracked files; inspect any such paths reported by `git status`. Run `npm run build` during rehearsal or after the section if it cannot fit here.

**Expected result:** Both query variants return `SUP-1039`, clearing returns the full list, the chosen filter behaves as before, and tests pass. Treat these as targets until actually observed during rehearsal and delivery.

**Learner participation:** Independently compare the two queries, review a changed line, and check a filter or test result in a working delivery clone; discuss what the evidence means.

**Verification:** Confirm the same case appears for both searches, original display capitalization remains, the list and filter behave correctly, and the test runner reports success. Do not infer success from a proposed change, old test results, or a screenshot.

**Troubleshooting / fallback:** If results differ, reset the filters, confirm Vite is serving the edited clone, and inspect the comparison and diff. If a test fails, read the failure and ask Copilot to explain it before making a focused correction; do not disable tests or claim success. If time or access prevents verification, mark the improvement and Checkpoint 01B incomplete; a rehearsed screenshot may illustrate the target but is not proof of the live result.

**Optional screenshot:** After an actually successful rehearsal, capture both searches returning the same case and the reviewed diff or passing test result.

#### E — Checkpoint 01B and recap (49–50 min)

**Timing / objective:** 1 minute to confirm a small, reviewed improvement and distinguish this checkpoint from Checkpoint 01.

**Say:** “We explored the repository first, identified a real usability problem, asked Copilot for a focused proposal, reviewed it before implementation, and then inspected and verified the change.”

**Show / Do:** Ask learners to point to their reviewed search change and one independent verification. Checkpoint 01B is separate from the read-only Checkpoint 01 on Slide 15.

**Copy-ready prompt or command:** No new prompt is required; refer to the reviewed diff and `npm test` result from Step D.

**Expected result:** Each participant has **one small, reviewed, working improvement that they understand and have independently verified**. Only say this has been achieved when the change and verification were actually observed; otherwise identify the missing step.

**Learner participation:** Explain one change and how they independently checked it; learners without a working clone should report what still needs verification.

**Verification:** Confirm the proposal was reviewed, the diff was inspected, both searches and a filter were checked, and the test result was observed. Do not equate watching a screenshot with independent verification.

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

If unrelated work is staged, do not continue to commit it. If the tag already exists, inspect it rather than moving it, and choose a different checkpoint name if needed. The example stages the expected helper and existing test file; adjust the paths if the reviewed focused tests are elsewhere. Inspect the staged changes before committing:

```bash
git add src/utils/filters.js src/utils/filters.test.js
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

<details>
<summary>Previously used improvement prompts (reference only)</summary>

The required Slide 16 walkthrough uses the exact prompts in Steps B and C above. These earlier variants are retained for reference, not as additional timed activities.

```text
In the Mona Bank Support page, searching for `refund` finds a case, but searching for `Refund` does not. I want the search to be case-insensitive while preserving the existing UI, layout, and other filtering behavior. Inspect the current implementation, identify the smallest appropriate change, explain which files and tests would be affected, and propose an implementation plan. Do not modify any files yet. Wait for my approval.
```

```text
Proceed with the reviewed case-insensitive Support search improvement. Keep the change focused, preserve the existing category, priority, and status filters, and avoid modifying unrelated application behavior. Add or adjust focused tests where appropriate. When finished, explain the changes and show how I can verify them.
```

</details>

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
