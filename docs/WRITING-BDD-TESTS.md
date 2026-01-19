# Writing BDD Tests - Playwright Modern Framework

This document explains how to create, structure, and execute BDD (Behavior-Driven Development) tests using Cucumber and Playwright in the Playwright Modern Framework.

---

# 1. What is BDD?
BDD (Behavior-Driven Development) allows tests to be written in plain English using the Gherkin language.

This makes tests readable and writable by:
- QA Analysts
- Business Analysts
- Product Owners
- Automation Engineers

Gherkin keywords include:
- **Feature**
- **Scenario**
- **Given**
- **When**
- **Then**
- **And**

---

# 2. Folder Structure for BDD

```
tests/bdd/
  features/   → .feature files written in English
  steps/      → Step definitions (TypeScript)
  support/    → Hooks and World (browser/page lifecycle)
```

---

# 3. Writing a Feature File
Feature files describe tests in natural language.

Example:

```gherkin
Feature: Search docs
  As a user, I want to access the Playwright documentation
  So that I can learn quickly

  Scenario: Navigate to docs
    Given I am on the home page
    When I open the "Docs" link
    Then I should see a page title containing "Playwright"
```

Guidelines:
- One feature per file
- Keep scenarios simple and readable
- Use consistent language

---

# 4. Step Definitions
Each Gherkin step must match a TypeScript function in the `steps/` folder.

Example:

```ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { PwWorld } from '../support/world';

Given('I am on the home page', async function (this: PwWorld) {
  await this.page.goto(this.baseURL);
});

When('I open the {string} link', async function (this: PwWorld, text: string) {
  await this.page.getByRole('link', { name: text }).first().click();
});

Then('I should see a page title containing {string}', async function (this: PwWorld, expected: string) {
  await expect(this.page).toHaveTitle(new RegExp(expected, 'i'));
});
```

Best practices:
- Keep steps focused on one action
- Reuse step patterns using parameters (like `{string}`)
- Avoid UI selectors directly in feature files

---

# 5. Using World & Hooks
The `support/` folder contains Playwright + Cucumber integration.

### World
Stores browser, context, and page objects.

### Hooks
Automatic setup and teardown around test execution.

Example:
- Launch browser once
- Create a fresh context per scenario
- Capture screenshots on failure

---

# 6. Running BDD Tests
Run all BDD tests:
```
npm run bdd
```

Generate BDD HTML report:
```
npm run bdd:report
```

Open:
```
reports/bdd-report/index.html
```

---

# 7. Tips for Writing Good BDD

## ✔ Focus on behavior, not implementation
Bad:
```
When I click the blue button at the top right corner
```
Good:
```
When I submit the login form
```

## ✔ Keep steps reusable
Use parameters (`{string}`, `{int}`) to avoid duplication.

## ✔ Keep scenarios small
If a scenario is too long, split it.

## ✔ Use Background for common steps
```gherkin
Background:
  Given I am logged in
```

## ✔ Organize features by business domain
Examples:
- authentication
- onboarding
- payments
- dashboard

---

# 8. When to Use BDD vs Spec Tests

Use **BDD** when:
- Writing tests for business rules
- Stakeholders need readable tests
- Scenarios describe behavior, not UI details

Use **spec.ts** when:
- Testing complex UI interactions
- Writing low-level technical tests
- Needing faster execution

---

# 9. Summary

BDD testing in this framework is:
- Easy for business users to read
- Powerful for automation engineers
- Backed by Playwright for browser and API automation
- Integrated with reporting, CI/CD, and Page Objects

By separating feature files and step definitions, you get the best of both worlds: readability and maintainability.

---
# End of WRITING BDD documentation
