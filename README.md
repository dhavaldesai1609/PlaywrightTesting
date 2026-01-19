# PlaywrightTesting - Complete Testing Framework

A comprehensive **Playwright-based testing framework** featuring UI, API, BDD, visual regression, and accessibility testing with modern best practices.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](docs/CI-CD-AZURE.md)
[![Tests](https://img.shields.io/badge/tests-60+-blue)](tests/)
[![Playwright](https://img.shields.io/badge/Playwright-1.48.2-blue)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue)](https://www.typescriptlang.org)

## 📋 Overview

This repository contains a **production-ready testing framework** demonstrating:

### ✅ Test Types
- **UI Testing** - Page Object Model with Guru99 example
- **API Testing** - 5 public APIs with service classes (JSONPlaceholder, PokéAPI, Rick & Morty, OpenTrivia, Dog API)
- **BDD Testing** - Cucumber feature files with step definitions
- **Visual Testing** - Screenshot comparison and visual regression
- **Accessibility Testing** - WCAG compliance checks

### 🏗️ Architecture
- **Page Objects** - Reusable UI methods (Guru99Page, LoginPage)
- **Service Classes** - Reusable API methods (JSONPlaceholderService, PokéAPIService, etc.)
- **Helper Utilities** - Validation, schema checking, API response handling
- **TypeScript** - Full type safety across the framework

### 📊 Test Coverage
- **60+ Test Cases** (10 UI + 50 API)
- **10-Step Systematic Tests** - Clear workflow demonstration
- **Schema Validation** - JSON schema validation for API responses
- **Nested Data Validation** - Complex object and array testing
- **Performance Testing** - Response time validation

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ or higher
- **npm** or **yarn**
- **Git**

### Installation

```bash
# Clone repository
git clone https://github.com/dhavaldesai1609/PlaywrightTesting.git
cd PlaywrightTesting

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Build TypeScript
npm run build
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test type
npx playwright test tests/ui/
npx playwright test tests/api/
npx playwright test tests/a11y/

# Run with specific options
npx playwright test --headed              # Show browser
npx playwright test --debug               # Debug mode
npx playwright test --reporter=list       # List reporter
npx playwright test -g "Step 1"          # Run specific test
npx playwright test --workers=1          # Single worker

# Generate HTML report
npx playwright show-report
```

## 📁 Project Structure

```
PlaywrightTesting/
├── src/
│   ├── pages/                    # Page Objects (UI)
│   │   ├── Guru99Page.ts
│   │   └── LoginPage.ts
│   ├── helpers/                  # Service Classes & Utilities
│   │   ├── jsonplaceholderService.ts
│   │   ├── pokeapiService.ts
│   │   ├── rickandmortyService.ts
│   │   ├── opentriviaService.ts
│   │   ├── dogapiService.ts
│   │   ├── apiValidation.ts
│   │   ├── schema.ts
│   │   └── a11y.ts
│   └── contracts/                # JSON Schemas
│       ├── jsonplaceholder.schema.json
│       ├── pokeapi.schema.json
│       └── rickandmorty.schema.json
├── tests/
│   ├── ui/                       # UI Tests
│   │   ├── guru99.spec.ts
│   │   ├── guru99-example.spec.ts
│   │   ├── login.spec.ts
│   │   └── visual.spec.ts
│   ├── api/                      # API Tests
│   │   ├── jsonplaceholder-refactored.spec.ts
│   │   ├── pokeapi-refactored.spec.ts
│   │   ├── rickandmorty-refactored.spec.ts
│   │   ├── opentrivia-refactored.spec.ts
│   │   ├── dogapi-refactored.spec.ts
│   │   └── [original test files]
│   ├── bdd/                      # BDD Tests
│   │   ├── features/
│   │   ├── steps/
│   │   └── support/
│   └── a11y/                     # Accessibility Tests
│       └── a11y.spec.ts
├── docs/                         # Documentation
│   ├── SETUP.md
│   ├── FRAMEWORK-OVERVIEW.md
│   ├── API-SERVICE-CLASSES.md
│   ├── API-TESTING-EXAMPLES.md
│   ├── PAGE-OBJECT-MODEL.md
│   ├── WRITING-BDD-TESTS.md
│   ├── CI-CD-AZURE.md
│   └── TROUBLESHOOTING.md
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── cucumber.js                   # Cucumber configuration
└── package.json                  # Dependencies
```

## 📖 Documentation

See docs/SETUP.md for step-by-step installation and docs/FRAMEWORK-OVERVIEW.md for architecture details.
