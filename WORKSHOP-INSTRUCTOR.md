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

1. Install Node.js 20.19+ and run `npm install`, `npm test`, and `npm run build`. All three should succeed, and 26 tests should pass.
2. Run `npm run dev` and open http://localhost:5173 in a full-screen browser.
3. In a fresh clone, tag the baseline locally so you can restore it between sessions:

   ```bash
   git tag baseline
   ```

4. Confirm the reserved behavior:
   - On **Support**, search `refund` → 1 case. Search `Refund` → 0 cases (the empty state appears).
   - Opening a support case shows its status, but there is no way to change it.

---

## Demo 01 — Understand and explore

**Goal:** learners use Copilot Chat to explore an unfamiliar codebase, then make one small supervised change.

### Suggested exploration questions

| Question for Copilot | What learners should discover |
| --- | --- |
| "Where does this app start?" | `index.html` → `src/main.jsx` → `src/App.jsx` |
| "Where is the sample data stored?" | `src/data/` (`issue-seed.json`, `transactions.json`, `accounts.js`) |
| "How do the pages connect?" | `App.jsx` reads the URL hash and renders one page from `src/pages/` |
| "How does issue data reach the screen?" | `App.jsx` loads `issue-seed.json` into state → `SupportPage` → `filterIssues()` → `IssueList` → `IssueCard` |
| "How is the issue list filtered?" | `src/utils/filters.js`: `filterIssues` combines `matchesSearch` and `matchesField` |
| "Where is `filterIssues` called?" | Only in `src/pages/SupportPage.jsx` |

**Useful contrast:** transaction search in `src/utils/transactions.js` already ignores case, but issue search in `src/utils/filters.js` does not. Ask learners to compare them.

### Reserved improvement: case-insensitive issue search

- **Symptom:** Searching `Refund` or `DUPLICATE` on the Support page finds nothing, even though matching cases exist.
- **Scope:** a small change inside `matchesSearch` in `src/utils/filters.js`. Layout, the other filters, and the IssueList component should not change.
- **Review points:** the original casing in titles stays the same on screen; searching by ID (`sup-1041`) also works; an empty search still shows every case.
- **Checkpoint:** commit and tag `demo-01`.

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

| Situation | Command |
| --- | --- |
| Reset everything to the baseline | `git reset --hard baseline` (removes uncommitted work) |
| Restore files without moving the branch | `git checkout baseline -- .` |
| Jump to the start of a demo | `git checkout demo-01` (or `demo-02`, `demo-03`) |
| Keep each learner's work separate | `git switch -c learner-name baseline` |

If a demo runs long, restore the previous checkpoint tag and continue from there, so every group starts the next demo from a known state.

## Data notes

- All figures are deterministic and calculated from `src/data/transactions.json`, with the "today" date fixed to **Nov 28, 2026** (`STATEMENT_DATE` in `src/data/accounts.js`).
- Several support cases match real entries in the transaction data, for example the duplicate Café Octavia charges on Nov 24, the Pixel & Pine charge on Nov 19, and the $12 service fees. Learners can cross-reference them.
- Transfers between accounts are excluded from income and spending totals (`isTransfer` in `src/utils/finance.js`).
