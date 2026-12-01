# 🧰 Before the Workshop

Prepare the environment, preserve the starter, and practice the connected demonstrations before delivery.

**Guides:** **[Before the Workshop](00-BEFORE-THE-WORKSHOP.md)** · [Demo 01: Ask](01-DEMO-01-ASK.md) · [Demo 02: Plan](02-DEMO-02-PLAN.md) · [Demo 03: Build](03-DEMO-03-BUILD.md) · [Demo 04: Verify](04-DEMO-04-VERIFY.md)

> [!WARNING]
> Keep the public starter unfinished. Use a separate delivery copy for workshop changes.

## 🧭 In this guide

- [Workshop overview and starter gaps](#workshop-overview-and-starter-gaps)
- [How to use these guides](#how-to-use-these-guides)
- [Preparation and prerequisites](#before-the-workshop)
- [Intentionally unfinished baseline](#must-stay-unfinished-in-the-baseline)
- [Checkpoints and restoring](#checkpoints-and-restoring)
- [Data notes](#data-notes)

---

## Workshop overview and starter gaps

This guide is for instructors running the four-hour **GitHub Copilot Fundamentals** workshop. Learners don't need it, and the app runs without it.

The baseline app is intentionally complete and polished, with **three gaps reserved for the demos**. Do not fill these gaps before the workshop.

| Reserved gap | Where it lives | Used in |
| --- | --- | --- |
| Issue search is case-sensitive | `src/utils/filters.js` → `matchesSearch` | Demo 01 |
| Issue status cannot be changed | `src/App.jsx`, `src/utils/issues.js`, `src/components/IssueDetail.jsx` | Demos 02–03 |
| No tests for status updates | `src/utils/*.test.js` | Demo 04 |

## How to use these guides

Each demonstration guide uses the same labels so you can follow it while sharing your screen:

| Label | What it tells you |
| --- | --- |
| **Timing** / **Section time** | Elapsed minutes and the slide on screen. |
| **Objective** | What learners should be able to do afterward. |
| **Say** | Suggested talking points; adapt them to your own words. |
| **Show / Do** | What to display or run, in order. |
| **💬 Copy-ready Copilot prompt** | The exact prompt to paste into Copilot, with its purpose above it. |
| **Expected result** | What a good outcome looks like. |
| **Learner participation** | How learners take part. |
| **Verification** | How to check the result against source code or observed behavior. |
| **Troubleshooting** | What to do when something goes wrong or time runs short. |

> [!TIP]
> Copilot's responses vary between runs. Treat each expected result as a target to check against, not a guaranteed response.

---

## Before the workshop

Prepare and practice in advance; do not make participants install everything during the four-minute setup overview. Ask them to prepare Git, Node.js, the repository, and the GitHub Copilot App beforehand where practical. They need Copilot access and, for installation, network access to the npm registry. Mona Bank needs no database, API key, or banking account.

1. Open the public [Mona Bank repository](https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank). From a parent directory where `mona-bank-baseline` does not already exist, clone it and check the tools:

   ```bash
   git clone https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank.git mona-bank-baseline
   cd mona-bank-baseline
   git --version
   node --version
   npm --version
   ```

   The project's `package.json` and locked Vitest version require Node `^22.12.0 || ^24.0.0 || >=26.0.0`. Use Node 24 for the workshop, or another supported version. Verify this again if the lockfile changes.
2. In this disposable workshop clone, install the locked dependencies, run the baseline tests and production build, and start Vite:

   ```bash
   npm ci
   npm test
   npm run build
   npm run dev
   ```

   `npm ci` replaces the clone's `node_modules`. Expect the baseline's 26 unit tests to pass and the build to complete. Keep the dev server running and open its printed local URL, normally http://localhost:5173. If that port is in use, use the URL Vite actually prints. Stop the server with `Ctrl+C` when finished.
3. Open this **same local folder** in the GitHub Copilot App, confirm Copilot can inspect its files, and open the [participant worksheet](../workshop/REPOSITORY-INVESTIGATION.md). Verify your screen sharing shows both browser and source. If demonstrating from a ZIP, use GitHub's **Code → Download ZIP**, extract it, and open the extracted folder; explain that it has no Git history or ready-made Git checkpoints.
4. On **Support**, set category, priority, and status to their **All** options: `refund` should show one case; `Refund` should show none. Open a case to verify that its status is displayed but cannot be edited. The app is fictional; never use real financial or customer information.
5. After confirming this is the intended clean starting revision, record a local recovery point:

   ```bash
   git status --short
   git rev-parse HEAD
   git tag baseline
   ```

   `git status --short` should be empty; stop and inspect any changes before tagging. If `baseline` already exists, inspect it with `git show --no-patch baseline` rather than moving it. Do not assume the public repository's latest commit will always be the same baseline.
6. Stop the reference clone's server with `Ctrl+C`. Keep that clone pristine and create a separate delivery clone using [Checkpoints and restoring](#checkpoints-and-restoring). In the new delivery folder run `npm ci`, `npm test`, `npm run build`, and `npm run dev`. Open the URL printed by this server and open **this delivery folder** in Copilot; use this same clone for the live improvement. Recheck the two Support searches and the read-only status there.
7. Do a full practice run of the sequence in your delivery environment. Confirm Copilot access, response times, setup, and timing: the 50-minute section allows five minutes for introductory slides, 35 minutes for Demo 01, and ten minutes for the checkpoint and improvement, as described in [Demo 01's timing note](01-DEMO-01-ASK.md#section-02-timing--50-minutes-total). Results from a practice run help you prepare, but always observe the live results during delivery rather than presenting earlier ones as current.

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

---

**Previous:** [Demo 04: Verify](04-DEMO-04-VERIFY.md) · **Next:** [Demo 01: Ask](01-DEMO-01-ASK.md)
