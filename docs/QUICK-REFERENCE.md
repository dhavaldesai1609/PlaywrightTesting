# Framework Quick Reference Guide

## 📚 Helper Classes Overview

### 1. BaseAPIService
**What**: Abstract base class for reusable API operations
**Location**: `src/helpers/base/BaseAPIService.ts`
**When to use**: Extend when creating new service classes

```typescript
import { BaseAPIService } from './base/BaseAPIService';

export class ApiService extends BaseAPIService {
  constructor(context: APIRequestContext) {
    super(context, 'https://api.example.com');
  }

  async fetchData(id: number) {
    return this.get(`/endpoint/${id}`);
  }
}
```

**Available Methods**:
- `get<T>(endpoint)` - GET request
- `post<T>(endpoint, payload)` - POST request
- `patch<T>(endpoint, payload)` - PATCH request
- `delete(endpoint)` - DELETE request
- `extractPagination(response)` - Parse pagination info
- `filterBy<T>(items, property, value)` - Filter array
- `mapProperty<T, R>(items, property)` - Extract property
- `validateNotEmpty<T>(array, context)` - Validate array not empty
- `validateRequiredFields(obj, fields)` - Validate required fields

---

### 2. CommonAssertions
**What**: Centralized assertion library for consistent test validation
**Location**: `src/helpers/common/CommonAssertions.ts`
**When to use**: In all tests for uniform assertion patterns

```typescript
import { CommonAssertions } from '@helpers/common/CommonAssertions';

// Array assertions
CommonAssertions.assertArrayNotEmpty(data, 'collection');
CommonAssertions.assertArrayCount(data, expectedCount);
CommonAssertions.assertNoDuplicates(ids);

// Property assertions
CommonAssertions.assertHasProperties(obj, ['id', 'name', 'email']);
CommonAssertions.assertPropertyType(obj.name, 'name', 'string');
CommonAssertions.assertNestedProperty(obj, 'address.city');

// Value assertions
CommonAssertions.assertContains(array, expectedValue);
CommonAssertions.assertInRange(value, min, max);
CommonAssertions.assertNoNullValues(obj);
CommonAssertions.assertSorted(array, selector, 'asc');

// Performance assertions
CommonAssertions.assertResponseTime(duration, maxMs);
CommonAssertions.assertRecentDate(date, seconds);
```

---

### 3. TestDataFactory
**What**: Generate reusable test data without duplication
**Location**: `src/helpers/common/TestDataFactory.ts`
**When to use**: For test data generation instead of hard-coding

```typescript
import { TestDataFactory } from '@helpers/common/TestDataFactory';

// Generate test objects
const testObject = TestDataFactory.generateUser();
const customObject = TestDataFactory.generateUser({ 
  email: 'custom@example.com' 
});

// Generate collections
const items = TestDataFactory.generateArray(
  () => TestDataFactory.generateUser(), 
  count
);

// Random utilities
const randomEmail = TestDataFactory.randomEmail();
const randomString = TestDataFactory.randomString(length);
const randomUUID = TestDataFactory.randomUUID();
const randomNumber = TestDataFactory.randomNumber(min, max);
const pastDate = TestDataFactory.generatePastDate(days);
const futureDate = TestDataFactory.generateFutureDate(days);
```

---

## 📝 Test Organization Patterns

### 10-Step Test Pattern (Recommended)

Every test follows this consistent pattern:

```typescript
test('Feature description', async ({ request }) => {
  // 1. Setup: Create service and test data
  const service = new JSONPlaceholderService(request);
  const testData = TestDataFactory.generatePost();

  // 2. Action: Execute API call
  const response = await service.createPost(testData);

  // 3. Validate Status: Check HTTP status
  CommonAssertions.assertPropertyType(response, 'id', 'number');

  // 4. Validate Structure: Check response structure
  CommonAssertions.assertHasProperties(response, ['id', 'userId', 'title', 'body']);

  // 5. Validate Types: Verify field types
  CommonAssertions.assertPropertyType(response.title, 'title', 'string');
  CommonAssertions.assertPropertyType(response.userId, 'userId', 'number');

  // 6. Validate Values: Check specific values
  expect(response.userId).toBe(testData.userId);

  // 7. Validate Relationships: Check data relationships
  CommonAssertions.assertNestedProperty(response, 'id');

  // 8. Validate Business Logic: Check business rules
  expect(response.id).toBeGreaterThan(0);

  // 9. Validate Performance: Check response time
  CommonAssertions.assertResponseTime(Date.now() - startTime, 1000);

  // 10. Cleanup: Optional cleanup if needed
});
```

---

## 🔄 Migration Path

### For Existing Tests

**Before**:
```typescript
const response = await request.get('https://api.example.com/users/1');
const user = await response.json();

expect(user).toHaveProperty('id');
expect(user).toHaveProperty('name');
expect(user).toHaveProperty('email');
expect(user.id).toBeLessThan(1000);
expect(user.name).toBeTruthy();
```

**After**:
```typescript
const service = new JSONPlaceholderService(request);
const user = await service.getUserById(1);

CommonAssertions.assertHasProperties(user, ['id', 'name', 'email']);
CommonAssertions.assertPropertyType(user.id, 'id', 'number');
CommonAssertions.assertInRange(user.id, 0, 1000);
```

---

## 📂 File Organization

```
src/
├── services/
│   ├── dogapiService.ts          ← API service classes
│   ├── jsonplaceholderService.ts
│   ├── pokeapiService.ts
│   └── ...
│
├── helpers/
│   ├── base/
│   │   └── BaseAPIService.ts          ← Extend this for new services
│   ├── common/
│   │   ├── CommonAssertions.ts        ← Use in all tests
│   │   └── TestDataFactory.ts         ← Use for test data
│   ├── pages/
│   │   └── [PageName].ts              ← Page objects
│   ├── apiValidation.ts
│   ├── schema.ts
│   └── a11y.ts
│
├── contracts/
│   ├── user.schema.json
│   ├── jsonplaceholder.schema.json
│   └── ...
│
└── pages/
    ├── LoginPage.ts
    └── DashboardPage.ts
```

---

## 🎯 Common Tasks

### Create a New API Service

1. **Create service file** in `src/helpers/api/services/`
2. **Extend BaseAPIService**
3. **Add service-specific methods**

```typescript
import { BaseAPIService } from '../base/BaseAPIService';

export class MyAPIService extends BaseAPIService {
  constructor(context: APIRequestContext) {
    super(context, 'https://api.example.com');
  }

  async listItems(page = 1) {
    return this.get(`/items?page=${page}`);
  }

  async getItem(id: number) {
    return this.get(`/items/${id}`);
  }

  async createItem(data: any) {
    return this.post('/items', data);
  }
}
```

---

### Add a New Assertion

1. **Open** `src/helpers/common/CommonAssertions.ts`
2. **Add static method**

```typescript
static assertCustomValidation(value: any, expectedValue: any): void {
  console.log(`Asserting ${value} equals ${expectedValue}`);
  expect(value).toBe(expectedValue);
}
```

---

### Generate Test Data

```typescript
// Option 1: Use existing generators
const user = TestDataFactory.generateUser();
const post = TestDataFactory.generatePost();

// Option 2: Customize existing generators
const customUser = TestDataFactory.generateUser({
  email: 'specific@example.com',
  name: 'Specific Name'
});

// Option 3: Add custom generator to TestDataFactory
// Then use: TestDataFactory.generateMyType()
```

---

## 🔗 Import Paths

```typescript
// Services
import { JSONPlaceholderService } from '@services/jsonplaceholderService';
import { PokéAPIService } from '@services/pokeapiService';

// Assertions
import { CommonAssertions } from '@helpers/common/CommonAssertions';

// Test Data
import { TestDataFactory } from '@helpers/common/TestDataFactory';

// Base Classes
import { BaseAPIService } from '@helpers/base/BaseAPIService';

// Pages
import { LoginPage } from '@pages/LoginPage';
import { Guru99Page } from '@pages/Guru99Page';
```

**Note**: These paths assume `@helpers`, `@pages`, `@contracts` aliases are configured in `tsconfig.json`

---

## ✅ Best Practices

### ✓ Do:
- Use `CommonAssertions` for all validations
- Extend `BaseAPIService` for new API services
- Use `TestDataFactory` for test data
- Follow the 10-step test pattern
- Keep services focused on API operations
- Log assertions for debugging

### ✗ Don't:
- Use raw `expect()` calls (use `CommonAssertions` instead)
- Duplicate HTTP methods across services
- Hard-code test data
- Mix test data generation with test logic
- Create custom HTTP methods in services

---

## 🚀 Quick Start

### Running Tests

```bash
# Run all tests
npm test

# Run specific test suites
npm run test:ui      # UI tests
npm run test:api     # API tests
npm run test:mobile  # Mobile tests (Pixel 5 & iPhone 12)

# Run BDD tests
npm run bdd

# Run specific file
npm test -- jsonplaceholder.spec.ts

# Run with UI
npm test -- --ui

# Run in debug mode
npm test -- --debug

# Generate Allure report
npm run allure:report
```

### Building

```bash
# Check for TypeScript errors
npm run build
```

### Reports

```bash
# View Playwright HTML report
npm run test:report

# View Allure detailed report
npm run allure:report

# View BDD HTML report
npm run bdd:report
```

### Documentation

- [FRAMEWORK-OVERVIEW.md](../docs/FRAMEWORK-OVERVIEW.md) - System architecture
- [HELPERS-REORGANIZATION.md](../docs/HELPERS-REORGANIZATION.md) - Helper consolidation details
- [FEATURE-ROADMAP.md](../docs/FEATURE-ROADMAP.md) - Planned features
- [PROJECT-STRUCTURE.md](../docs/PROJECT-STRUCTURE.md) - File organization

---

## 📞 Support

**Issues with imports?** Check `tsconfig.json` for path aliases
**Tests not running?** Check `playwright.config.ts` for configuration
**Need more assertions?** Add to `CommonAssertions.ts` or create issue

---

**Last Updated**: Today
**Framework Version**: 1.0.0 (Post-Consolidation)
