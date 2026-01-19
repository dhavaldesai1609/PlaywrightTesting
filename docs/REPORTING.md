# Reporting - Playwright Modern Framework

This document explains all reporting capabilities available in the Playwright Modern Framework, including Playwright HTML reports, BDD reports, JUnit XML output, and trace/video artifacts.

---

# 1. Playwright HTML Report

Playwright automatically generates a rich HTML report showing:
- Test execution flow
- DOM snapshots
- Screenshots
- Videos
- Trace timeline
- Error locations

## How to open the HTML report
```
npm run test:report
```

The report is generated in:
```
playwright-report/
```

You can also open it manually:
```
npx playwright show-report
```

---

# 2. BDD (Cucumber) HTML Report

BDD tests generate a separate HTML report using `multiple-cucumber-html-reporter`.

### How to generate it
```
npm run bdd:report
```

The report appears in:
```
reports/bdd-report/
```

### What this report includes
- Each scenario
- Individual step results
- Embedded failure screenshots
- Execution timestamps
- Tags and metadata

This report is great for business stakeholders.

---

# 3. JUnit XML Reports (for CI/CD)

Both Playwright and BDD produce JUnit XML files compatible with Azure DevOps and other CI systems.

### Playwright JUnit output
```
reports/junit-playwright.xml
```

### BDD JUnit output
```
reports/cucumber.xml
```

These are consumed by CI platforms to:
- Display pass/fail trends
- Power test analytics dashboards
- Track regressions across builds

---

# 4. Trace Viewer (Debugging Deep Failures)

Playwright generates `.zip` trace files containing:
- DOM snapshots
- Network logs
- Console logs
- Step-by-step timeline
- UI screenshots

### How to open trace files
```
npx playwright show-trace trace.zip
```

Trace viewer helps reconstruct exactly what happened before a failure.

---

# 5. Video Artifacts

Playwright records videos of failing tests when configured.

These videos are stored alongside trace files and are uploaded as artifacts in CI/CD.

Video helps you quickly see what happened without reading logs.

---

# 6. Screenshot Artifacts

Screenshots are captured:
- On failure
- On specific steps if configured

Screenshots appear in:
```
reports/test-results/
```

They are automatically attached to the HTML report.

---

# 7. Visual Regression Reports

If your test uses snapshots:
```
expect(await page.screenshot()).toMatchSnapshot('baseline.png')
```
Playwright will:
- Compare with baseline images
- Highlight pixel differences
- Show visual comparison inside the HTML report

---

# 8. How Reports Integrate Into Azure DevOps

Azure DevOps pipeline publishes:

### Playwright reports
- HTML → `playwright-html-report`
- JUnit → `junit-playwright.xml`
- Traces & Videos → artifacts

### BDD reports
- Cucumber HTML → `bdd-html-report`
- JUnit → `cucumber.xml`

These appear under:
```
Pipelines → Runs → Artifacts
```

Azure also reads JUnit XML to populate the "Tests" tab.

---

# 9. Best Practices for Reports

## ✔ Treat reports as your living documentation
HTML reports provide deep technical insight.
BDD HTML reports provide business-readable results.

## ✔ Always check traces for non-obvious failures
They show the exact UI state and step flow.

## ✔ Store reports as long-term artifacts in CI
Good for audit, compliance, and trend analysis.

## ✔ Enable screenshots, videos, and traces for failure debugging
They drastically reduce time spent investigating bugs.

---

# 10. Summary

The Playwright Modern Framework provides:
- Playwright HTML reports for engineers
- BDD HTML reports for business users
- JUnit XML reports for CI dashboards
- Traces, videos, and screenshots for debugging
- Visual regression snapshots for UI change detection

These reporting layers ensure the framework is suitable for enterprise-level quality assurance, transparency, and defect analysis.

---
# End of REPORTING documentation
