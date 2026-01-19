import { test, expect } from '@playwright/test';
import { validateWithSchema } from '@helpers/schema';
import { APIResponseValidator, APIRequestBuilder } from '@helpers/apiValidation';
import rickandmortySchemas from '@contracts/rickandmorty.schema.json';
/**
 * Rick and Morty API Tests
 * Tests pagination, filtering, nested complex data structures
 * Base URL: https://rickandmortyapi.com/api
 */
test.describe('Rick and Morty API - Pagination & Filtering Examples', () => {
    const baseUrl = 'https://rickandmortyapi.com/api';
    test('GET /character - List all characters with pagination', async ({ request }) => {
        await test.step('Test 1: GET characters with pagination metadata', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/character?page=1`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /character');
            // Validate pagination structure
            expect(data.info).toBeDefined();
            expect(data.info.count).toBeGreaterThan(0);
            expect(data.info.pages).toBeGreaterThan(0);
            APIResponseValidator.validatePaginationMetadata(data.info);
            APIResponseValidator.validateArrayNotEmpty(data.results, 'characters');
            console.log(`✓ Pagination: Page 1/${data.info.pages}, Total characters: ${data.info.count}`);
        });
    });
    test('GET /character with page filtering', async ({ request }) => {
        await test.step('Test 2: Navigate through pagination pages', async () => {
            const builder = new APIRequestBuilder(request);
            // Page 1
            const { data: page1 } = await builder.getAndValidate(`${baseUrl}/character?page=1`);
            const firstCharacter = page1.results[0].name;
            // Page 2
            const { data: page2 } = await builder.getAndValidate(`${baseUrl}/character?page=2`);
            const secondPageCharacter = page2.results[0].name;
            // Validate different results
            expect(firstCharacter).not.toBe(secondPageCharacter);
            expect(page2.info.prev).toBeDefined();
            console.log(`✓ Pagination working - Page 1: ${firstCharacter}, Page 2: ${secondPageCharacter}`);
        });
    });
    test('GET /character/:id - Single character with complex nested data', async ({ request }) => {
        await test.step('Test 3: GET single character with full details', async () => {
            const characterId = 1; // Rick Sanchez
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/character/${characterId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /character/{id}');
            // Validate schema
            validateWithSchema(rickandmortySchemas.character, data);
            // Validate basic fields
            APIResponseValidator.validateRequiredFields(data, ['id', 'name', 'status', 'species', 'gender']);
            // Validate field types
            APIResponseValidator.validateFieldTypes(data, {
                'id': 'number',
                'name': 'string',
                'status': 'string',
                'gender': 'string'
            });
            console.log(`✓ Character ${data.name} - Status: ${data.status}, Species: ${data.species}`);
        });
    });
    test('Complex nested data - Origin and Location objects', async ({ request }) => {
        await test.step('Test 4: Validate nested origin and location structures', async () => {
            const characterId = 1;
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}/character/${characterId}`);
            // Validate origin object
            expect(data.origin).toBeDefined();
            expect(data.origin.name).toBeDefined();
            expect(data.origin.url).toBeDefined();
            // Validate location object
            expect(data.location).toBeDefined();
            expect(data.location.name).toBeDefined();
            expect(data.location.url).toBeDefined();
            // Validate nested structure
            APIResponseValidator.validateNestedStructure(data, 'origin.name', 'string');
            APIResponseValidator.validateNestedStructure(data, 'location.url', 'string');
            console.log(`✓ Origin: ${data.origin.name}, Location: ${data.location.name}`);
        });
    });
    test('Complex nested data - Episode array', async ({ request }) => {
        await test.step('Test 5: Validate nested episode array', async () => {
            const characterId = 1;
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}/character/${characterId}`);
            // Validate episodes array
            expect(Array.isArray(data.episode)).toBeTruthy();
            APIResponseValidator.validateArrayNotEmpty(data.episode, 'episodes');
            // Validate episode URLs are properly formatted
            APIResponseValidator.validateArrayItems(data.episode, (url) => url.includes('/episode/'), 'for episode URLs');
            console.log(`✓ Character appeared in ${data.episode.length} episodes`);
        });
    });
    test('GET /character with name filter', async ({ request }) => {
        await test.step('Test 6: Search characters by name', async () => {
            const builder = new APIRequestBuilder(request);
            const searchName = 'Morty';
            const { response, data } = await builder.getAndValidate(`${baseUrl}/character?name=${searchName}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /character?name=${searchName}`);
            // Validate results contain search term
            APIResponseValidator.validateArrayNotEmpty(data.results, `characters with "${searchName}"`);
            data.results.forEach(character => {
                expect(character.name.toLowerCase()).toContain(searchName.toLowerCase());
            });
            console.log(`✓ Found ${data.results.length} characters with "${searchName}" in name`);
        });
    });
    test('GET /character with status filter', async ({ request }) => {
        await test.step('Test 7: Filter characters by status', async () => {
            const builder = new APIRequestBuilder(request);
            const statuses = ['alive', 'dead', 'unknown'];
            for (const status of statuses) {
                const { response, data } = await builder.getAndValidate(`${baseUrl}/character?status=${status}`);
                APIResponseValidator.validateStatusCode(response.status(), 200);
                // Validate all results match filter
                data.results.forEach(character => {
                    expect(character.status.toLowerCase()).toBe(status.toLowerCase());
                });
                console.log(`✓ Status filter "${status}" - Found ${data.results.length} characters`);
            }
        });
    });
    test('GET /location - Locations with character references', async ({ request }) => {
        await test.step('Test 8: GET locations and validate structure', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/location?page=1`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /location');
            // Validate pagination
            APIResponseValidator.validatePaginationMetadata(data.info);
            APIResponseValidator.validateArrayNotEmpty(data.results, 'locations');
            // Validate location structure
            data.results.forEach(location => {
                expect(location.id).toBeDefined();
                expect(location.name).toBeDefined();
                expect(location.type).toBeDefined();
                expect(Array.isArray(location.residents)).toBeTruthy();
            });
            console.log(`✓ Location list validated - ${data.results.length} locations retrieved`);
        });
    });
    test('GET /episode - Episodes with pagination', async ({ request }) => {
        await test.step('Test 9: GET episodes with character references', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/episode?page=1`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /episode');
            // Validate pagination
            APIResponseValidator.validatePaginationMetadata(data.info);
            APIResponseValidator.validateArrayNotEmpty(data.results, 'episodes');
            // Validate episode structure
            data.results.forEach(episode => {
                expect(episode.id).toBeDefined();
                expect(episode.name).toBeDefined();
                expect(episode.episode).toBeDefined();
                expect(Array.isArray(episode.characters)).toBeTruthy();
            });
            console.log(`✓ Episodes validated - ${data.results.length} episodes, Pages: ${data.info.pages}`);
        });
    });
    test('Combine multiple filters and data validation', async ({ request }) => {
        await test.step('Test 10: Complex filtering and data aggregation', async () => {
            const builder = new APIRequestBuilder(request);
            // Get alive characters
            const { data: aliveCharacters } = await builder.getAndValidate(`${baseUrl}/character?status=alive&page=1`);
            // Validate and aggregate data
            const charactersBySpecies = {};
            aliveCharacters.results.forEach(character => {
                const species = character.species;
                charactersBySpecies[species] = (charactersBySpecies[species] || 0) + 1;
            });
            expect(Object.keys(charactersBySpecies).length).toBeGreaterThan(0);
            console.log(`✓ Aggregated alive characters by species:`, charactersBySpecies);
            console.log(`✓ Total combinations: ${Object.keys(charactersBySpecies).length} species`);
        });
    });
});
