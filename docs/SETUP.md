# Setup Guide (Moderate Level)

This guide explains how to install, configure, and run the Playwright Modern Framework, even if you are not deeply technical. Follow the steps exactly as written and you will have the framework running successfully.

---

# 1. Prerequisites

Before running the framework, install the following:

## 1.1 Node.js (version 20 or higher)
Download from:
https://nodejs.org

Verify installation:
node -v
npm -v

If version is below 20, upgrade Node.js before continuing.

## 1.2 Git (optional)
Only needed if you clone the repo.  
Not required if you received the project folder directly.

---

# 2. Getting the Framework Ready

## 2.1 Navigate to the project folder
Open your terminal (PowerShell on Windows, Terminal on macOS/Linux):

cd playwright-modern-full

You should see folders like:

src/
tests/
configs/
docs/
azure-pipelines/

---

# 3. Install Dependencies

The framework uses many helpful libraries (Playwright, TypeScript, Cucumber, etc.). Install them by running:

npm install

**Important:** If you see an error like `No matching version found for cucumber-junit@^2.0.1`, ensure that:
- Your `package.json` has `cucumber-junit` version `^1.7.1` or compatible
- Run `npm install` again after correcting the version

---

# 4. Install Playwright Browsers

Playwright uses its own browser binaries. Install them using:

npx playwright install --with-deps

This installs:
- Chromium
- Firefox
- WebKit
- Required dependencies for your OS

---

# 5. Running Tests

## 5.1 Running Classic Playwright Tests (spec.ts)

Run all UI tests:
npm run test:ui

Run API tests:
npm run test:api

Run mobile tests (Pixel 5 & iPhone 12):
npm run test:mobile

View the Playwright HTML report:
npm run test:report

This opens an interactive report showing:
- screenshots
- videos
- test steps
- DOM snapshots
- trace logs

Generate and view Allure detailed report:
npm run allure:report

---

## 5.2 Running BDD Tests (Cucumber)

Run all BDD scenarios:

npm run bdd

Generate the BDD HTML report:

npm run bdd:report

You can open the report manually:

reports/bdd-report/index.html

---

# 6. Using Environments (dev, qa, stage, prod)

The framework loads environment-specific values from the /configs folder.

To set environments:

macOS/Linux:
export ENV=qa

Windows PowerShell:
$Env:ENV="qa"

---

# 7. Running Individual Tests

If you want to run only one test file:

Classic Playwright (spec.ts):
npx playwright test tests/ui/login.spec.ts

BDD (by scenario name):
npx cucumber-js --name "Navigate to docs"

---

# 8. Adding Your Own Tests

You can add new tests under these folders:

UI Tests → tests/ui  
API Tests → tests/api  
BDD Feature Files → tests/bdd/features  
BDD Step Definitions → tests/bdd/steps  
Page Objects → src/pages  
API Services → src/services

The framework automatically detects new test files.

---

# 9. Troubleshooting

Browsers not installed:
npx playwright install --with-deps

ENV not applying:
macOS/Linux: export ENV=qa
Windows: $Env:ENV="qa"

BDD steps not matching:
Check exact spelling/capitalization between .feature and .ts files.

Tests timing out:
npm run test:debug

---

# 10. Summary

After completing this guide, you can:
- Install and configure the framework
- Run classic Playwright tests
- Run BDD tests
- Generate HTML reports
- Switch environments
- Add new UI/API/A11y/BDD tests

This setup guide is designed to help even non-technical users get started quickly and confidently.
