# ITPM-ASSIGNMENT-1

Simple Playwright test suite for the SwiftTranslator site used in the assignment.

## Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)

## Setup

Open a terminal in the project folder `ITPM-ASSIGNMENT-1` and run:

```powershell
npm install
npx playwright install
```

The first command installs the project devDependencies. The second installs Playwright browsers.

## Run tests

- Run the full test suite:

```powershell
npm test
```

- Run tests using the Chromium project specifically:

```powershell
npm run test:chromium
```

- Run a single test file:

```powershell
npx playwright test test/example.spec.js
```

- Run a single test by name (example):

```powershell
npx playwright test -g "Pos_Fun_0001 - Simple present sentence"
```

## Files

- Tests: [test/example.spec.js](test/example.spec.js)
- npm scripts: [package.json](package.json)

## Troubleshooting

- If you run `npm test` from the parent folder, use the `--prefix` flag:

```powershell
npm --prefix ITPM-ASSIGNMENT-1 test
```

- If Playwright reports no tests found, ensure the `import { test, expect } from '@playwright/test'` line appears only once per test file and the test file exports no conflicting identifiers.

---
Created for assignment: ITPM-ASSIGNMENT-1
