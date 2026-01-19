# API Service Classes - Reusable Methods Implementation

## Overview
Created reusable **API Service Classes** that follow the **Page Object Model** pattern (like UI tests) to eliminate code duplication and improve maintainability. Each service encapsulates API-specific methods with clear, systematic organization.

## Service Classes Created

### 1. **JSONPlaceholderService**
**File:** `src/helpers/jsonplaceholderService.ts`

Reusable methods for JSONPlaceholder API:
- `getAllPosts(page, limit)` - Fetch paginated posts
- `getPostById(postId)` - Get single post
- `getPostComments(postId)` - Get nested comments
- `getAllUsers()` - Fetch all users
- `getUserById(userId)` - Get single user with nested data
- `createPost(title, body, userId)` - Create new post via POST
- `validateUserStructure(user)` - Validate nested address/company

**Usage in Tests:** `tests/api/jsonplaceholder-refactored.spec.ts`

---

### 2. **PokéAPIService**
**File:** `src/helpers/pokeapiService.ts`

Reusable methods for PokéAPI:
- `getPokémonList(limit, offset)` - Get paginated Pokémon
- `getPokémonById(pokémonId)` - Get single Pokémon
- `getTypeById(typeId)` - Get type with Pokémon list
- `getAbilityById(abilityId)` - Get ability details
- `validatePokémonStructure(pokémon)` - Validate types, abilities, stats arrays
- `getPokémonByType(typeId, limit)` - Get Pokémon with comparative metrics

**Usage in Tests:** `tests/api/pokeapi-refactored.spec.ts`

---

### 3. **RickAndMortyService**
**File:** `src/helpers/rickandmortyService.ts`

Reusable methods for Rick and Morty API:
- `getCharacters(page)` - Get paginated character list
- `getCharacterById(characterId)` - Get single character
- `searchCharactersByName(name)` - Search with filters
- `getCharactersByStatus(status)` - Filter by alive/dead/unknown
- `getLocations(page)` - Get locations
- `getEpisodes(page)` - Get episodes
- `validateCharacterStructure(character)` - Validate nested origin/location
- `getCharactersBySpecies()` - Aggregate by species

**Usage in Tests:** `tests/api/rickandmorty-refactored.spec.ts`

---

### 4. **OpenTriviaService**
**File:** `src/helpers/opentriviaService.ts`

Reusable methods for OpenTrivia API:
- `getTrivia(options)` - Fetch with optional filters
- `getQuestionsByAmount(amount)` - Get specific count
- `getQuestionsByCategory(categoryId, amount)` - Filter by category
- `getQuestionsByDifficulty(difficulty, amount)` - Filter by difficulty
- `getQuestionsByType(type, amount)` - Filter by type (multiple/boolean)
- `getFilteredQuestions(...)` - Multi-parameter filtering
- `validateQuestionStructure(question)` - Validate structure
- `validateDifficulty(questions, expected)` - Validate difficulty match
- `validateType(questions, expected)` - Validate type match

**Usage in Tests:** `tests/api/opentrivia-refactored.spec.ts`

---

### 5. **DogAPIService**
**File:** `src/helpers/dogapiService.ts`

Reusable methods for Dog API:
- `getAllBreeds()` - Get all breeds with sub-breeds
- `getBreedImages(breed)` - Get images for breed
- `getSubBreedImages(breed, subBreed)` - Get sub-breed images
- `getSubBreeds(breed)` - Get sub-breeds list
- `getRandomBreedImages(breed, count)` - Get random breed images
- `getRandomImage()` - Get single random image
- `getMultipleRandomImages(count)` - Get batch of random images
- `discoverBreeds()` - Workflow: discover multiple breeds
- `verifyBreedExists(breed)` - Check breed accessibility

**Usage in Tests:** `tests/api/dogapi-refactored.spec.ts`

---

## Refactored Test Files

### Pattern: 10-Step Systematic Organization
Each refactored test file follows the same pattern as UI tests with clear step numbering:

```typescript
test('Step 1: Get posts', async () => {
  await test.step('Fetch posts', async () => {
    const { data, count } = await service.getAllPosts(1, 10);
    expect(count).toBe(10);
  });

  await test.step('Validate structure', async () => {
    // ... validation code
  });
});

test('Step 2: Get single post', async () => {
  // ... more steps
});

// ... Steps 3-10
```

### Test Files Created:
1. **jsonplaceholder-refactored.spec.ts** - 10 steps, JSONPlaceholder service
2. **pokeapi-refactored.spec.ts** - 10 steps, PokéAPI service
3. **rickandmorty-refactored.spec.ts** - 10 steps, Rick & Morty service
4. **opentrivia-refactored.spec.ts** - 10 steps, OpenTrivia service
5. **dogapi-refactored.spec.ts** - 10 steps, Dog API service

---

## Benefits of Service Classes

### 1. **Code Reusability**
```typescript
// Before: Duplicated in every test
const { response, data } = await builder.getAndValidate(url);
APIResponseValidator.validateStatusCode(response.status(), 200);

// After: Single line
const post = await service.getPostById(1);
```

### 2. **Consistency**
All tests use the same methods, ensuring consistent API interaction patterns

### 3. **Maintainability**
- Change API behavior in one place (service class)
- All tests automatically use updated logic
- Easier debugging

### 4. **Readability**
Tests now read like business logic:
```typescript
const users = await service.getAllUsers();
const comments = await service.getPostComments(1);
await service.validateUserStructure(user);
```

### 5. **Reduced Test Code**
- ~100 lines → ~50 lines per test file
- Focus on test scenarios, not implementation details

---

## Structure Comparison

### Old Pattern (Inline):
```
test.describe() 
  → test()
    → test.step()
      → APIRequestBuilder.getAndValidate()
      → APIRequestBuilder.postAndValidate()
      → APIResponseValidator.validateStatusCode()
      → APIResponseValidator.validateArrayNotEmpty()
      → ... validation chaining
```

### New Pattern (Service-Based):
```
test.describe()
  → test.beforeAll() → Initialize Service
  → test() - Step 1
    → test.step() → service.getAllPosts()
    → test.step() → service.validateStructure()
  → test() - Step 2
    → test.step() → service.getPostById()
    → test.step() → assertions
  → ... Steps 3-10
```

---

## Running Refactored Tests

```bash
# Run JSONPlaceholder refactored tests
npx playwright test tests/api/jsonplaceholder-refactored.spec.ts

# Run all refactored tests
npx playwright test tests/api/*-refactored.spec.ts

# Run specific step
npx playwright test tests/api/jsonplaceholder-refactored.spec.ts -g "Step 1"

# Run with detailed output
npx playwright test tests/api/pokeapi-refactored.spec.ts --reporter=list --headed
```

---

## Service Class Implementation Details

### Shared Patterns

#### 1. Constructor Pattern
```typescript
let service: JSONPlaceholderService;

test.beforeAll(async ({ playwright }) => {
  const context = await playwright.request.newContext();
  service = new JSONPlaceholderService(context);
});
```

#### 2. Method Pattern
```typescript
async getAllPosts(page: number = 1, limit: number = 10) {
  const { response, data } = await this.builder.getAndValidate(
    `${this.baseUrl}/posts?_page=${page}&_limit=${limit}`
  );

  APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /posts');
  APIResponseValidator.validateArrayNotEmpty(data, 'posts');

  return { data, count: data.length };
}
```

#### 3. Error Handling
Services throw descriptive errors for invalid responses:
```typescript
if (data.status !== 'success') throw new Error('API returned non-success status');
if (!Array.isArray(data.message)) throw new Error('Response message is not an array');
```

---

## Next Steps

### Use Refactored Tests as New Standard
1. Replace old test files with refactored versions
2. Keep service classes for new API integrations
3. Create new services for additional APIs using the same pattern

### Extend Services
```typescript
// Example: Add new method to existing service
async getPostsByUser(userId: number) {
  const { data: allPosts } = await this.getAllPosts(1, 100);
  return allPosts.filter((p: any) => p.userId === userId);
}
```

### Create Tests for New APIs
Follow the same structure:
1. Create `NewAPIService` in `src/helpers/newapi-service.ts`
2. Create tests in `tests/api/newapi-refactored.spec.ts`
3. Implement 10-step pattern with 2-3 steps per test

---

## Files Summary

| File | Type | Purpose |
|------|------|---------|
| `src/helpers/jsonplaceholderService.ts` | Service | JSONPlaceholder API methods |
| `src/helpers/pokeapiService.ts` | Service | PokéAPI methods |
| `src/helpers/rickandmortyService.ts` | Service | Rick & Morty API methods |
| `src/helpers/opentriviaService.ts` | Service | OpenTrivia API methods |
| `src/helpers/dogapiService.ts` | Service | Dog API methods |
| `tests/api/jsonplaceholder-refactored.spec.ts` | Tests | JSONPlaceholder refactored tests |
| `tests/api/pokeapi-refactored.spec.ts` | Tests | PokéAPI refactored tests |
| `tests/api/rickandmorty-refactored.spec.ts` | Tests | Rick & Morty refactored tests |
| `tests/api/opentrivia-refactored.spec.ts` | Tests | OpenTrivia refactored tests |
| `tests/api/dogapi-refactored.spec.ts` | Tests | Dog API refactored tests |

---

## Notes

- All service classes follow TypeScript best practices
- Services use APIRequestBuilder with ignoreHTTPSErrors for SSL bypass
- Validation happens within service methods for consistency
- Tests focus on scenarios and workflows, not implementation details
- Build completes successfully with `npm run build`
