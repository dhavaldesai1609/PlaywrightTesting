# API Testing Examples Guide

## Overview
This project contains 5 comprehensive API testing examples using Playwright and different public APIs. Each example demonstrates real-world testing patterns including:

- **GET requests** with data retrieval
- **POST requests** with payload submission
- **Schema validation** using JSON Schema
- **Response code validation** (HTTP status codes)
- **Complex nested data structures** validation
- **Pagination** testing
- **Query parameter filtering**
- **Performance testing**
- **Error handling**

---

## Test Files and APIs

### 1. **JSONPlaceholder** - `tests/api/jsonplaceholder.spec.ts`
**Base URL:** https://jsonplaceholder.typicode.com

**What it tests:**
- ✅ GET /posts (pagination & filtering)
- ✅ GET /posts/:id (single resource)
- ✅ GET /posts/:id/comments (nested data)
- ✅ GET /users (complex nested objects)
- ✅ POST /posts (creation with validation)
- ✅ Schema validation for posts, users, comments
- ✅ Response time performance

**Real-world scenarios:**
- Retrieving paginated posts with limits
- Validating nested address and company objects
- Creating new resources and validating responses
- Email format validation
- Complete workflow: create post then retrieve comments

**10 Tests included:**
1. GET /posts with pagination
2. GET single post by ID
3. GET nested comments for post
4. GET users with complex data
5. GET single user with nested validation
6. POST create new post
7. POST with schema validation
8. Error handling (404 responses)
9. Complete workflow (POST then GET)
10. Performance validation

---

### 2. **PokéAPI** - `tests/api/pokeapi.spec.ts`
**Base URL:** https://pokeapi.co/api/v2

**What it tests:**
- ✅ GET /pokemon (pagination with offset)
- ✅ GET /pokemon/:id (deeply nested data)
- ✅ Nested types array structure
- ✅ Nested abilities with hidden flag
- ✅ Nested stats with detailed metrics
- ✅ GET /type/:id (filtering by type)
- ✅ GET /ability/:id (ability relationships)
- ✅ Comparative analysis across resources
- ✅ Multiple pagination strategies

**Real-world scenarios:**
- Handling large paginated datasets (1000+ Pokémon)
- Validating deeply nested array structures
- Cross-referencing data (types, abilities, stats)
- Boolean field validation (is_hidden)
- Data aggregation and analysis

**10 Tests included:**
1. List Pokémon with pagination
2. Pagination with offset filtering
3. Single Pokémon with complex data
4. Nested types array validation
5. Nested abilities with boolean fields
6. Nested stats with filtering
7. Type filtering and relationships
8. Ability filtering and Pokémon list
9. Comparative analysis by type
10. Multiple pagination limits validation

---

### 3. **Rick and Morty API** - `tests/api/rickandmorty.spec.ts`
**Base URL:** https://rickandmortyapi.com/api

**What it tests:**
- ✅ GET /character (pagination info structure)
- ✅ GET /character with page navigation
- ✅ GET /character/:id (nested objects)
- ✅ Nested origin and location objects
- ✅ Nested episode array
- ✅ Name parameter filtering
- ✅ Status parameter filtering (alive/dead/unknown)
- ✅ GET /location with residents
- ✅ GET /episode with characters
- ✅ Multiple filter combinations

**Real-world scenarios:**
- Parsing pagination metadata (count, pages, next, prev)
- String filtering with case-insensitive matching
- Enum validation (status: alive, dead, unknown)
- URL references in nested objects
- Data aggregation (characters by species)

**10 Tests included:**
1. List characters with pagination
2. Navigate through pages
3. Single character with full details
4. Nested origin/location validation
5. Nested episode array validation
6. Name search filtering
7. Status filtering (enum validation)
8. Locations with residents
9. Episodes with characters
10. Multiple filter combinations & data aggregation

---

### 4. **OpenTrivia API** - `tests/api/opentrivia.spec.ts`
**Base URL:** https://opentdb.com/api.php

**What it tests:**
- ✅ GET trivia questions (default parameters)
- ✅ Amount parameter filtering (5, 10, 20)
- ✅ Category parameter filtering
- ✅ Difficulty parameter filtering (easy, medium, hard)
- ✅ Type parameter filtering (multiple, boolean)
- ✅ Combined multi-parameter filtering
- ✅ HTML encoding validation
- ✅ Response code validation (success/error codes)
- ✅ Answer uniqueness validation
- ✅ Performance metrics

**Real-world scenarios:**
- Query parameter combinations
- HTML entity handling in responses
- Enum validation (difficulty, type, category)
- Array answer validation (multiple choice vs boolean)
- Response code interpretation
- Pagination through result sets

**10 Tests included:**
1. Default parameters
2. Amount parameter filtering
3. Category filtering
4. Difficulty filtering
5. Question type filtering
6. Combined multi-parameter filtering
7. HTML encoding & content validation
8. Response code scenarios
9. Pagination simulation
10. Performance & consistency metrics

---

### 5. **Dog API** - `tests/api/dogapi.spec.ts`
**Base URL:** https://dog.ceo/api

**What it tests:**
- ✅ GET /breeds/list/all (list all breeds)
- ✅ GET /breed/:breed/images (breed images)
- ✅ GET /breed/:breed/:sub_breed/images (sub-breed images)
- ✅ GET /breed/:breed/list (sub-breeds list)
- ✅ GET /breed/:breed/images/random/:num (random images)
- ✅ GET /image/random (single random image)
- ✅ GET /images/random/:number (multiple random images)
- ✅ Breed discovery workflow
- ✅ Data consistency validation
- ✅ Performance across endpoints

**Real-world scenarios:**
- URL pattern validation (.jpg, .png, etc.)
- Array operations on breed lists
- Nested object structures (breed -> sub-breeds)
- Workflow combining multiple endpoints
- URL format validation

**10 Tests included:**
1. List all dog breeds
2. Get images for specific breed
3. Get sub-breed images
4. Get sub-breeds list
5. Get random breed images
6. Get single random image
7. Get multiple random images
8. Breed discovery workflow
9. Data consistency across endpoints
10. Performance validation

---

## Helper Classes

### APIResponseValidator
Located in `src/helpers/apiValidation.ts`

**Methods:**
- `validateStatusCode(code, expected, context)` - Check HTTP status
- `validateHeaders(headers, requiredHeaders)` - Validate response headers
- `validateResponseTime(time, maxTime)` - Performance validation
- `validateRequiredFields(data, fields)` - Check required fields exist
- `validateFieldTypes(data, expectedTypes)` - Type validation
- `validateArrayNotEmpty(array, context)` - Array validation
- `validatePaginationMetadata(data, fields)` - Pagination structure
- `validateNestedStructure(data, path, type)` - Nested object validation
- `validateArrayItems(array, condition, context)` - Array item filtering

### APIRequestBuilder
Located in `src/helpers/apiValidation.ts`

**Methods:**
- `getAndValidate(url, options)` - GET with response time tracking
- `postAndValidate(url, payload, options)` - POST with payload logging
- `patchAndValidate(url, payload)` - PATCH requests
- `deleteAndValidate(url)` - DELETE requests

---

## Schema Files

Located in `src/contracts/`:

- **jsonplaceholder.schema.json** - Post, User, Comment schemas
- **pokeapi.schema.json** - Pokemon, Pokemon List schemas
- **rickandmorty.schema.json** - Character, Character List schemas

Each schema includes:
- Required fields
- Data types
- Nested object structures
- Array definitions

---

## Running the Tests

### Run all API tests:
```bash
npm test tests/api/
```

### Run specific API test:
```bash
npm test tests/api/jsonplaceholder.spec.ts
npm test tests/api/pokeapi.spec.ts
npm test tests/api/rickandmorty.spec.ts
npm test tests/api/opentrivia.spec.ts
npm test tests/api/dogapi.spec.ts
```

### Run with specific options:
```bash
# Run only on Chromium
npx playwright test tests/api/ --project chromium

# Run in debug mode
npx playwright test --debug

# Run with headed browser
npx playwright test --headed

# Generate HTML report
npx playwright show-report
```

---

## Key Testing Patterns Demonstrated

### 1. **Status Code Validation**
```typescript
APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /users');
```

### 2. **Schema Validation**
```typescript
validateWithSchema(jsonplaceholderSchemas.post, postData);
```

### 3. **Nested Data Validation**
```typescript
APIResponseValidator.validateNestedStructure(data, 'address.street', 'string');
```

### 4. **Pagination Validation**
```typescript
APIResponseValidator.validatePaginationMetadata(data.info);
expect(data.results.length).toBeLessThanOrEqual(10);
```

### 5. **Array Item Filtering**
```typescript
APIResponseValidator.validateArrayItems(
  data.results,
  (question) => question.difficulty === 'hard'
);
```

### 6. **Performance Testing**
```typescript
APIResponseValidator.validateResponseTime(responseTime, 5000);
```

### 7. **Workflow Testing**
- Create resource (POST)
- Retrieve resource (GET)
- Validate nested data
- Compare responses

---

## Common Validations Included

✅ HTTP Status Codes (200, 201, 404)
✅ Response Headers
✅ Response Time Thresholds
✅ Required Fields
✅ Data Types
✅ Array Structure
✅ Nested Objects
✅ Pagination Metadata
✅ Enum Values (status, difficulty, type)
✅ URL Format Validation
✅ Email Format Validation
✅ HTML Encoding
✅ Answer Uniqueness
✅ Data Consistency
✅ Complete Workflows

---

## Best Practices Used

1. **Page Object Model** - APIRequestBuilder for consistent request handling
2. **Helper Functions** - APIResponseValidator for reusable validations
3. **Schema Validation** - JSON Schema for data structure validation
4. **Descriptive Logging** - Console output for test visibility
5. **Test Organization** - test.step() for organized test reports
6. **Error Handling** - Proper response code handling
7. **Performance Testing** - Response time validation
8. **Workflow Testing** - Multi-step scenarios
9. **Data Validation** - Type checking and format validation
10. **Reusability** - DRY principle with helper methods

---

## Notes

- All tests use public APIs with no authentication required
- Tests are independent and can run in any order
- Some tests may require network access
- Response times may vary based on network conditions
- JSONPlaceholder provides mock data for CRUD operations
- Real APIs (PokéAPI, Rick & Morty, OpenTrivia, Dog API) return live data
