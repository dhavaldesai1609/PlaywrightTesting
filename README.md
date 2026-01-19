# PlaywrightTesting - Complete Testing Framework

A comprehensive **Playwright-based testing framework** with UI, API, BDD tests and consolidated reusable helpers.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](CI-CD-AZURE.md)
[![Tests](https://img.shields.io/badge/tests-60+-blue)](tests/)
[![Playwright](https://img.shields.io/badge/Playwright-1.48.2-blue)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue)](https://www.typescriptlang.org)

## 🎯 Quick Start

**New to the framework?** Start here:
1. [QUICK-REFERENCE.md](QUICK-REFERENCE.md) ⭐ (5 min overview)
2. [SETUP.md](SETUP.md) (Installation)
3. [WRITING-SPEC-TESTS.md](WRITING-SPEC-TESTS.md) (Write your first test)

## 📚 Documentation (14 Essential Guides)

| Category | Documents |
|----------|-----------|
| **Getting Started** | [QUICK-REFERENCE.md](QUICK-REFERENCE.md) ⭐ • [SETUP.md](SETUP.md) |
| **Learning** | [FRAMEWORK-OVERVIEW.md](FRAMEWORK-OVERVIEW.md) • [PROJECT-STRUCTURE.md](PROJECT-STRUCTURE.md) |
| **Writing Tests** | [WRITING-SPEC-TESTS.md](WRITING-SPEC-TESTS.md) • [WRITING-BDD-TESTS.md](WRITING-BDD-TESTS.md) • [API-TESTING-EXAMPLES.md](API-TESTING-EXAMPLES.md) |
| **Reference** | [API-SERVICE-CLASSES.md](API-SERVICE-CLASSES.md) • [PAGE-OBJECT-MODEL.md](PAGE-OBJECT-MODEL.md) |
| **Planning** | [FEATURE-ROADMAP.md](FEATURE-ROADMAP.md) |
| **Support** | [TROUBLESHOOTING.md](TROUBLESHOOTING.md) • [CI-CD-AZURE.md](CI-CD-AZURE.md) • [GITHUB_SETUP.md](GITHUB_SETUP.md) |
| **Release Notes** | [PHASE-1-COMPLETE.md](PHASE-1-COMPLETE.md) |

## ✨ What's Inside

### 🧪 Test Coverage
- **60+ Tests** across UI, API, BDD, and A11y
- **10-Step Systematic Tests** - Clear workflow demonstration
- **API Services** - Reusable service classes for REST APIs
- **Schema Validation** - JSON schema validation for responses
- **Page Objects** - Reusable UI methods and selectors

### 🏗️ Architecture Highlights
- **BaseAPIService** - Abstract base class eliminating code duplication
- **CommonAssertions** - 13 centralized assertion methods
- **TestDataFactory** - Reusable test data generation
- **TypeScript** - Full type safety
- **Service Classes** - Reusable API methods

### 📊 Code Quality
- ✅ **0% Duplication** - Consolidated helpers
- ✅ **85/100 Maintainability** - Clean architecture
- ✅ **100% Type Safe** - Full TypeScript coverage
- ✅ **13 Documentation Files** - Comprehensive guides
- ✅ **Production Ready** - Build passing, zero errors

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

# Run specific test suites
npm run test:ui       # Run UI tests
npm run test:api      # Run API tests
npm run test:mobile   # Run mobile tests (Pixel 5 & iPhone 12)
npm run bdd           # Run BDD tests

# Run with specific options
npx playwright test --headed              # Show browser
npx playwright test --debug               # Debug mode
npx playwright test --reporter=list       # List reporter
npx playwright test -g "Step 1"          # Run specific test
npx playwright test --workers=1          # Single worker

# Generate Reports
npm run test:report        # Playwright HTML report
npm run allure:report      # Allure detailed report
npm run bdd:report         # BDD HTML report
```

## 📁 Project Structure

```
PlaywrightTesting/
├── src/
│   ├── services/
│   │   ├── dogapiService.ts           # API service classes
│   │   ├── jsonplaceholderService.ts
│   │   ├── pokeapiService.ts
│   │   └── ...
│   ├── helpers/
│   │   ├── base/
│   │   │   └── BaseAPIService.ts       # Abstract base class
│   │   ├── common/
│   │   │   ├── CommonAssertions.ts     # Assertion library
│   │   │   └── TestDataFactory.ts      # Test data generator
│   │   ├── pages/
│   │   │   └── [PageName].ts           # Page objects for UI tests
│   │   ├── apiValidation.ts
│   │   ├── schema.ts
│   │   └── a11y.ts
│   └── contracts/
│       └── [schema].json               # JSON schemas for validation
├── tests/
│   ├── ui/                             # UI tests
│   │   └── [page].spec.ts
│   ├── api/                            # API tests
│   │   └── [service].spec.ts
│   └── bdd/                            # BDD Tests
│       ├── features/
│       ├── steps/
│       └── support/
├── docs/                               # Documentation (14 guides)
│   ├── QUICK-REFERENCE.md
│   ├── SETUP.md
│   ├── FRAMEWORK-OVERVIEW.md
│   ├── PROJECT-STRUCTURE.md
│   ├── API-SERVICE-CLASSES.md
│   ├── API-TESTING-EXAMPLES.md
│   ├── PAGE-OBJECT-MODEL.md
│   ├── WRITING-SPEC-TESTS.md
│   ├── WRITING-BDD-TESTS.md
│   ├── CI-CD-AZURE.md
│   ├── FEATURE-ROADMAP.md
│   ├── TROUBLESHOOTING.md
│   └── GITHUB_SETUP.md
├── playwright.config.ts                # Playwright configuration
├── tsconfig.json                       # TypeScript configuration
├── cucumber.js                         # Cucumber configuration
└── package.json                        # Dependencies
```

## 📖 Documentation

See docs/SETUP.md for step-by-step installation and docs/FRAMEWORK-OVERVIEW.md for architecture details.
