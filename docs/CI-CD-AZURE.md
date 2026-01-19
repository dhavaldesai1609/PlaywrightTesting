# Azure DevOps CI/CD Guide

This document explains how to run Playwright (spec tests) and Cucumber BDD tests in Azure DevOps using the provided pipeline file.

---

# 1. Pipeline File Location
The pipeline YAML file is located here:

azure-pipelines/playwright-ci.yml

This file defines everything required for CI/CD execution:
- Node setup
- Playwright browser installation
- Running spec (*.spec.ts) tests
- Running BDD (*.feature) tests
- Generating HTML, JUnit, trace, and video artifacts

---

# 2. What the Pipeline Does (High-Level)

## ✔ Step 1 — Install Node.js
Azure DevOps installs the Node.js version specified in pipeline variables.

## ✔ Step 2 — Install Dependencies
npm ci

## ✔ Step 3 — Install Playwright Browsers
npx playwright install --with-deps

## ✔ Step 4 — Run Classic Playwright Tests
npx playwright test --reporter=junit,html

## ✔ Step 5 — Run BDD Tests
npx cucumber-js --config cucumber.js

## ✔ Step 6 — Convert BDD JSON to JUnit
npx cucumber-junit < reports/cucumber.json > reports/cucumber.xml

## ✔ Step 7 — Generate BDD HTML Report
npx multiple-cucumber-html-reporter --reportName 'BDD Report' --jsonDir reports --reportPath reports/bdd-report

## ✔ Step 8 — Publish All Reports
Azure DevOps publishes HTML, JUnit, traces, and videos as artifacts.

---

# 3. Key Pipeline Tasks in YAML

## Install Node
- task: NodeTool@0
  inputs:
  versionSpec: $(NODE_VERSION)

## Install dependencies and browsers
npm ci
npx playwright install --with-deps

## Run spec tests
npx playwright test --reporter=junit,html

## Publish spec JUnit
- task: PublishTestResults@2
  inputs:
  testResultsFormat: 'JUnit'
  testResultsFiles: 'reports/junit-playwright.xml'

## Publish spec HTML
- task: PublishBuildArtifacts@1
  inputs:
  PathtoPublish: 'playwright-report'
  ArtifactName: 'playwright-html-report'

## Run BDD Tests
npx cucumber-js --config cucumber.js
npx cucumber-junit < reports/cucumber.json > reports/cucumber.xml
npx multiple-cucumber-html-reporter --reportName 'BDD Report' --jsonDir reports --reportPath reports/bdd-report

## Publish BDD results
- task: PublishTestResults@2
  inputs:
  testResultsFormat: 'JUnit'
  testResultsFiles: 'reports/cucumber.xml'

## Publish BDD HTML
- task: PublishBuildArtifacts@1
  inputs:
  PathtoPublish: 'reports/bdd-report'
  ArtifactName: 'bdd-html-report'

---

# 4. Pipeline Variables

NODE_VERSION: 20.x
ENV: dev

Override in Azure DevOps → Pipelines → Variables:

ENV = qa

---

# 5. Viewing Reports

Playwright HTML Report:
playwright-html-report

BDD HTML Report:
bdd-html-report

JUnit Results:
reports/*.xml

---

# 6. CI Best Practices

- Use environment variables for switching configs
- Tag tests for smoke/regression segmentation
- Upload JUnit to Azure Test Plans if needed
- Store credentials in Azure DevOps Library/KeyVault
- Run tests in parallel for faster pipelines

---

# 7. Summary

This CI/CD setup:
- Runs both spec and BDD suites
- Publishes all major reports
- Supports environment switching
- Works natively in Azure DevOps
- Includes debugging tools such as traces and videos

---

# End of CI-CD-AZURE.txt
