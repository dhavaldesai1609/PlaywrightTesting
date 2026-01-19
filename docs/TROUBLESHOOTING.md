# Troubleshooting - Playwright Modern Framework

This document provides solutions for the most common issues users face when working with the Playwright Modern Framework.

---

# 1. Browsers Not Installed
**Symptoms:**
- Tests fail immediately
- Error: "Browser executable not found"

**Fix:**
```
npx playwright install --with-deps
```

---

# 2. ENV Variable Not Being Applied
**Symptoms:**
- Tests always run against dev
- BASE_URL doesn’t change

**Fix:**

macOS/Linux:
```
export ENV=qa
```

Windows PowerShell:
```
$Env:ENV="qa"
```

Ensure `.env` files exist under:
```
configs/dev.env
configs/qa.env
```

---

# 3. BDD Step Not Recognized
**Symptoms:**
- Cucumber errors like "Undefined step"
- Steps appear correct but not executed

**Fix Checklist:**
- Step text **must match exactly**
- Step definitions must be inside:
```
tests/bdd/steps/
```
- Feature file text must not have extra spaces
- Cucumber must be pointed to correct directories via `cucumber.js`

---

# 4. Timeouts or Slow Tests
**Symptoms:**
- Long-running tests
- Timeout error messages

**Fixes:**
- Run in debug mode:
```
npm run test:debug
```
- Increase timeout in `playwright.config.ts`
- Add explicit waits only when needed
- Ensure network is stable

---

# 5. Missing or Broken Selectors
**Symptoms:**
- Playwright cannot find elements
- "Locator not found" errors

**Fixes:**
- Use recommended locators:
    - `getByRole()`
    - `getByLabel()`
    - `getByTestId()`
- Verify selectors with Inspector:
```
npx playwright codegen
```

---

# 6. Tests Passing Locally but Failing in CI
**Symptoms:**
- Works locally, fails in Azure DevOps

**Possible Causes & Fixes:**
- **Missing browsers:**
```
npx playwright install --with-deps
```
- **Timing differences:** Add retries in CI
- **Environment mismatch:** Ensure `ENV` variable is set in pipeline
- **Slow CI runner:** Increase test timeouts

---

# 7. Visual Regression Failures
**Symptoms:**
- Failing snapshot comparisons

**Fixes:**
- Approve new baseline:
```
npx playwright test --update-snapshots
```
- Ensure UI is stable and not animated

---

# 8. Accessibility Scan Failing
**Symptoms:**
- Serious or critical WCAG issues reported

**Fixes:**
- Review violations in the report
- Fix HTML semantics, ARIA roles, or contrast ratios

---

# 9. API Schema Validation Failures
**Symptoms:**
- Errors showing schema mismatch

**Fixes:**
- Update JSON Schema under `src/contracts/`
- Ensure API response matches required structure

---

# 10. Cucumber Report Not Generating
**Symptoms:**
- No HTML under `bdd-report`

**Fixes:**
```
npm run bdd
npm run bdd:report
```
Ensure this command exists in `package.json`.

---

# 11. Playwright Report Not Generating
**Symptoms:**
- No HTML report displayed

**Fixes:**
```
npm run test:report
```
Ensure output folder is not being deleted before report opens.

---

# 12. Trace Files Not Showing
**Fixes:**
- Ensure Playwright `use.trace` is set to `on`, `retain-on-failure`, or `on-first-retry`.
- Open via:
```
npx playwright show-trace trace.zip
```

---

# 13. Authentication / Login Issues
**Fixes:**
- Store login actions inside a Page Object
- Use test fixtures for API-based login
- Use environment-specific credentials in `.env` files

---

# 14. CI Artifact Upload Issues
**Symptoms:**
- Reports missing in Azure DevOps

**Fixes:**
- Ensure correct paths:
```
playwright-report/
reports/bdd-report/
```
- Validate `PublishBuildArtifacts` paths

---

# 15. npm Install Fails - Invalid Dependency Version
**Symptoms:**
- Error: `No matching version found for cucumber-junit@^2.0.1`
- Installation halts during `npm install`

**Fix:**
Update `package.json` to use a valid version of `cucumber-junit`:
```json
"cucumber-junit": "^1.7.1"
```
Then run:
```
npm install
```

---

# 16. ES Module Error - `__dirname` Not Defined
**Symptoms:**
- Error: `ReferenceError: __dirname is not defined in ES module scope`
- Occurs when running `npm test` or `npm run bdd`
- Caused by `playwright.config.ts` using `__dirname`

**Fix:**
Ensure `playwright.config.ts` properly imports `__dirname` for ES modules:
```typescript
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
```
This allows the config to resolve environment files correctly in `configs/` folder.

---

# 17. TypeScript Build Fails - Unterminated String in schema.ts
**Symptoms:**
- Error: `TS1002: Unterminated string literal` in `src/helpers/schema.ts`
- Build command fails: `npm run build`

**Fix:**
Ensure `src/helpers/schema.ts` has properly formatted code:
```typescript
import Ajv from "ajv";

export function validateWithSchema(schema: any, payload: any) {
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);
  if (!validate(payload)) {
    throw new Error(ajv.errorsText(validate.errors, { separator: "\n" }));
  }
}
```
The separator parameter must use `"\n"` with proper string escaping, not literal line breaks.

---

# 18. Common Debug Tips
- Use `page.pause()` inside tests
- Use `codegen` to inspect selectors
- Use trace viewer for deep debugging
- Run tests headed:
```
npx playwright test --headed
```
- Verify your build succeeds: `npm run build`

---

# Summary
This troubleshooting guide covers the majority of issues teams encounter when working with UI, API, BDD, accessibility, or visual checks in this Playwright-based framework.

If you experience issues not listed here, extend this file with new troubleshooting cases.

---
# End of Troubleshooting Documentation
