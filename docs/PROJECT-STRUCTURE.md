# Project Structure - Playwright Modern Framework

This document explains the full folder structure of the Playwright Modern Automation Framework. Each directory and file has a specific purpose that contributes to maintainability, scalability, and ease of use.

---

# 1. High-Level Structure

Below is the top-level structure of the framework:

```
playwright-modern-full/
│
├── src/
├── tests/
├── configs/
├── docs/
├── azure-pipelines/
├── playwright.config.ts
└── cucumber.js
```

Each folder has a well-defined role in the automation architecture.

---

# 2. The `src/` Folder (Core Framework Logic)

This directory contains all framework-level logic such as Page Objects, helpers, shared fixtures, data, and API schemas.

```
src/
  pages/
  services/
  helpers/
  fixtures/
  data/
  contracts/
```

## 2.1 `src/pages/`
Contains Page Object Model (POM) classes that wrap UI interactions and selectors.
- Example files:
    - `LoginPage.ts`
    - `DashboardPage.ts`
    - `SettingsPage.ts`

Purpose:
- Centralizes selectors
- Improves code reuse
- Keeps tests clean

## 2.2 `src/services/`
Contains API service classes that wrap API endpoints and HTTP methods.
- Services extend `BaseAPIService` base class
- Example files:
    - `dogapiService.ts`
    - `jsonplaceholderService.ts`
    - `pokeapiService.ts`

Purpose:
- Reusable API interactions
- Centralized endpoint management
- Consistent error handling

## 2.3 `src/helpers/`
Contains general-purpose utilities used across the framework.
- Core helpers in `base/` and `common/` subdirectories
- JSON Schema validation helper (`schema.ts`)
- API validation utilities (`apiValidation.ts`)
- Custom utilities if needed

## 2.3 `src/fixtures/`
Contains Playwright fixtures that extend or customize the test context.
- Used for authentication tokens
- API setup
- Global reusable test utilities

## 2.4 `src/data/`
Contains test data files in JSON or CSV formats.
Useful for data-driven testing.

## 2.5 `src/contracts/`
Contains JSON Schema files for API validation.
- Example: `user.schema.json`

---

# 3. The `tests/` Folder (Test Suites)

This folder includes all test types supported by the framework.

```
tests/
  ui/
  api/
  a11y/
  bdd/
```

## 3.1 `tests/ui/`
Contains Playwright spec tests using TypeScript (`*.spec.ts`).
- UI functional tests
- Visual regression tests

Example:
```
login.spec.ts
visual.spec.ts
```

## 3.2 `tests/api/`
Contains API tests using Playwright’s `request` API.
- Validates REST responses
- Uses JSON Schemas from `src/contracts`

## 3.3 `tests/a11y/`
Contains accessibility smoke tests.
- Uses Axe-core to detect WCAG violations

## 3.4 `tests/bdd/`
Contains all Cucumber BDD files.

Structure:
```
bdd/
  features/
  steps/
  support/
```

### `bdd/features/`
Contains BDD `.feature` files written in Gherkin syntax.

### `bdd/steps/`
Contains TypeScript step definitions.
They map Gherkin steps (Given/When/Then) to Playwright logic.

### `bdd/support/`
Contains the Cucumber World and Hooks.
- Handles browser launch
- Scenario setup/teardown

---

# 4. The `configs/` Folder (Environment Files)

Contains `.env` files for different test environments:
```
dev.env
qa.env
stage.env
prod.env
```

Each file contains environment-specific values such as:
```
BASE_URL=https://example.com
```

Tests automatically load the correct file based on the `ENV` variable.

---

# 5. The `azure-pipelines/` Folder (CI/CD Pipeline)

Contains the Azure DevOps YAML pipeline file.
```
azure-pipelines/playwright-ci.yml
```

The pipeline:
- Installs deps
- Runs spec tests
- Runs BDD tests
- Publishes reports

---

# 6. The `docs/` Folder

Contains all documentation files (setup, framework overview, FAQ, etc.).
Designed for onboarding users and maintaining process clarity.

---

# 7. Root-Level Files

## 7.1 `playwright.config.ts`
Primary configuration for Playwright Test.
Controls:
- Browsers
- Timeouts
- Reporters
- Projects
- Base URL

## 7.2 `cucumber.js`
Configuration for Cucumber BDD support.
Defines:
- Step file locations
- Output formats (JSON)
- Parallel execution

---

# 8. Summary

The project structure is designed to support:
- Clean separation of concerns
- High maintainability
- Collaboration between QA, developers, and business
- Scalable test development
- Smooth CI/CD integration

This layout ensures consistency, clarity, and flexibility across the entire automation effort.

---
# End of PROJECT STRUCTURE documentation
