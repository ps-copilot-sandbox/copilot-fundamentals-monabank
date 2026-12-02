# Mona Bank

Mona Bank is a **fictional digital banking app** for learning and live demonstrations. It has a dashboard, a transaction explorer, accounts and card controls, and a support case tracker, all built with React and Vite.

<p align="center">
  <img src="docs/images/mona-bank-dashboard.jpg" alt="Mona Bank dashboard showing a simulated total balance, Mona Debit card, monthly cash flow chart, and spending by category" width="900">
</p>

This repository is the starting point for the **GitHub Copilot Fundamentals** workshop: application code, fictional data, and baseline tests, without completed workshop solutions.

> **Everything in Mona Bank is simulated.** The account holder, balances, cards, transactions, and support cases are made-up sample data stored in this repository. The app never connects to a bank, never asks for real credentials, and cannot move money. Card controls such as "Freeze card" only change what you see during the current browser session.
>
> Mona Bank is not a GitHub product or a real financial service. The Octocat artwork comes from the official [GitHub Octodex](https://octodex.github.com) and is used here only for training purposes.

## Technology

- **React 19 + JavaScript/JSX** for the interface, with hash-based page navigation
- **Vite** for local development and production builds
- **CSS** with shared design tokens; **Lucide React** icons and locally bundled Inter/Manrope fonts
- **Vitest** for unit tests of the plain JavaScript helpers

There is no backend or persistent storage. Reloading the page resets simulated controls.

## Requirements

- [Node.js](https://nodejs.org) 24 (recommended, includes npm). The locked test runner also supports Node 22.12+ on 22.x and Node 26+.
- [Git](https://git-scm.com) to clone the repository

No database, cloud account, API key, environment variables, or Docker is needed. After dependency installation, the app works offline.

## Getting started

```bash
git clone https://github.com/ps-copilot-sandbox/copilot-fundamentals-monabank.git
cd copilot-fundamentals-monabank
npm ci          # install the versions in package-lock.json
npm run dev     # start the app at http://localhost:5173
```

Open the printed address in your browser. Edits to files in `src/` show up immediately.

## Other commands

```bash
npm test        # run the automated tests once (Vitest)
npm run build   # create a production build in dist/
npm run preview # serve the production build locally
```

Use `npm run test:watch` to re-run tests automatically while you work.

## What's inside

| Page | What it shows |
| --- | --- |
| **Dashboard** | Total balance, monthly cash flow, spending by category, recent activity, accounts, and insights |
| **Transactions** | Every transaction, with search, category, account, and money in/out filters |
| **Accounts & Cards** | Balance trends for each account and a virtual debit card with simulated controls |
| **Support** | Customer support cases with search and category, priority, and status filters |

## Project structure

```text
copilot-fundamentals-monabank/
├── package.json            # Dependencies and npm commands
├── vite.config.js          # Vite and Vitest configuration
├── WORKSHOP-INSTRUCTOR.md  # Instructor guide directory (not required to run the app)
├── Instructor/             # Facilitator preparation and four demo guides
│   ├── 00-BEFORE-THE-WORKSHOP.md
│   ├── 01-DEMO-01-ASK.md
│   ├── 02-DEMO-02-PLAN.md
│   ├── 03-DEMO-03-BUILD.md
│   └── 04-DEMO-04-VERIFY.md
├── index.html              # Page shell that loads src/main.jsx
├── docs/images/            # README screenshots (not bundled with the app)
├── public/brand/           # Official Octocat images from the Octodex
└── src/
    ├── main.jsx            # Entry point: loads fonts and styles, renders <App />
    ├── App.jsx             # Page navigation and shared state (support issues)
    ├── pages/              # One component per page
    ├── components/         # Reusable UI pieces (cards, charts, IssueList, ...)
    ├── data/               # Sample data
    │   ├── accounts.js     #   customer, accounts, and debit card
    │   ├── transactions.json
    │   └── issue-seed.json #   support cases
    ├── utils/              # Plain JavaScript helpers and adjacent *.test.js files
    │   ├── filters.js      #   support case filtering
    │   ├── issues.js       #   support case summaries
    │   ├── finance.js      #   dashboard calculations
    │   ├── transactions.js #   transaction filtering and grouping
    │   ├── insights.js     #   dashboard insights
    │   └── format.js       #   currency, date, and percent formatting
    └── styles/             # CSS, starting with tokens.css (colors, spacing, fonts)
```

### How data reaches the screen

1. Sample data lives in `src/data/`.
2. `App.jsx` loads the support cases into React state and passes them to the pages that need them.
3. Pages use helpers from `src/utils/` to filter or summarize the data.
4. Components in `src/components/` display the results.

The helpers in `src/utils/` are plain functions with no React code, so they are easy to read and test on their own.

## Workshop starting point

Follow **Ask → Plan → Build → Verify**: explore the code, plan a change, build it with Copilot, then test, review, and document the result.

Explore the pages, trace one support case from `src/data/issue-seed.json` to the screen, and run `npm test` before making changes. The baseline has 26 unit tests; it does not include browser or end-to-end tests.

Use the [repository investigation worksheet](workshop/REPOSITORY-INVESTIGATION.md) to practice exploring this or another codebase with Copilot.

Three improvements are intentionally left for the workshop: case-insensitive support search, editing a support case's status, and tests for status updates. Support search is currently case-sensitive and case details are read-only. These are exercise boundaries, not setup failures; complete them together during the workshop rather than applying a prebuilt solution.

All data stays local. The demo uses a fixed statement date of **November 28, 2026** for reproducible figures. Do not enter real customer information, banking details, or credentials.

Facilitators can use [the instructor guide](WORKSHOP-INSTRUCTOR.md) for the session flow. It contains guidance, not completed code solutions.

## Accessibility

Mona Bank supports keyboard navigation, shows visible focus outlines, and respects your system's "reduce motion" setting.

## License and branding

The original project code is available under the [MIT License](LICENSE).

The MIT License does not cover third-party artwork, GitHub trademarks, or official Octocat assets, including the images in `public/brand/`. Octocat images belong to GitHub, Inc. and are used here only for this training demonstration; they retain their respective ownership and usage restrictions.
