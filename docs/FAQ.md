# FAQ - Playwright Modern Framework

## 1. Do I need to know programming to use this framework?
No. You can use BDD `.feature` files written in English. Technical users can write the step definitions and Page Objects.

## 2. What’s the difference between Playwright spec tests and BDD tests?
- **Spec tests (`*.spec.ts`)**: Fast, technical, written directly in TypeScript.
- **BDD tests (`*.feature`)**: Business-readable, written in plain English, executed using Cucumber.

## 3. Where do I write UI tests?
Place UI tests inside: `tests/ui/` as `.spec.ts` files.

## 4. Where do I write API tests?
API tests go inside: `tests/api/`.

## 5. Where do I write BDD feature files?
BDD `.feature` files go inside: `tests/bdd/features/`.

## 6. Where do I write BDD step definitions?
Step definitions are stored in: `tests/bdd/steps/`.

## 7. What browsers does Playwright support?
Playwright supports Chromium, Firefox, and WebKit.

## 8. How do I switch environments?
macOS/Linux: `export ENV=qa`
Windows PowerShell: `$Env:ENV="qa"`

## 9. Why are some tests failing intermittently?
Causes may include:
- Timing issues
- Network instability
- Slow test environment
  Run in debug mode: `npm run test:debug`.

## 10. How do I rerun only one test file?
Use:
`npx playwright test tests/ui/yourfile.spec.ts`

## 11. Where are reports saved?
- Playwright HTML report: `playwright-report/`
- BDD HTML: `reports/bdd-report/`
- JUnit XML: `reports/*.xml`

## 12. Can I run tests in CI/CD?
Yes, using Azure DevOps and the provided YAML pipeline.

## 13. Can I add custom data or schemas?
Yes. Add:
- Test data → `src/data/`
- JSON schemas → `src/contracts/`

## 14. How do I debug UI tests?
Use Playwright inspector:
`npm run test:debug`

## 15. Can I add more environments?
Yes, add more `.env` files into `configs/`.

---
This FAQ covers the most common questions for working with the Playwright Modern Framework.
