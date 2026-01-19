import { test, expect } from '@playwright/test';
import { RickAndMortyService } from '@services/rickandmortyService';
/**
 * Rick and Morty API Tests - Service-Based Pattern
 * Uses RickAndMortyService for reusable methods
 * Organized in systematic steps
 */
test.describe('Rick and Morty API - Service Pattern', () => {
    let service;
    test.beforeAll(async ({ playwright }) => {
        const context = await playwright.request.newContext();
        service = new RickAndMortyService(context);
    });
    test('Step 1: Get paginated list of characters', async () => {
        await test.step('Fetch first page of characters', async () => {
            const data = await service.getCharacters(1);
            expect(data.results).toBeDefined();
            expect(data.results.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${data.results.length} characters from page 1`);
        });
        await test.step('Validate pagination metadata', async () => {
            const data = await service.getCharacters(1);
            expect(data.info.count).toBeGreaterThan(0);
            expect(data.info.pages).toBeGreaterThan(0);
            expect(data.info.next).toBeTruthy();
            console.log(`✓ Pagination: Count=${data.info.count}, Pages=${data.info.pages}`);
        });
    });
    test('Step 2: Get single character by ID', async () => {
        await test.step('Fetch character with valid ID', async () => {
            const character = await service.getCharacterById(1);
            expect(character.id).toBe(1);
            expect(character.name).toBeTruthy();
            console.log(`✓ Fetched character: ${character.name}`);
        });
        await test.step('Validate character base structure', async () => {
            const character = await service.getCharacterById(2);
            expect(character.status).toBeTruthy();
            expect(character.species).toBeTruthy();
            expect(character.gender).toBeTruthy();
            console.log(`✓ Character structure validated`);
        });
    });
    test('Step 3: Search characters by name', async () => {
        await test.step('Search for Rick Sanchez', async () => {
            const characters = await service.searchCharactersByName('Rick');
            expect(characters.length).toBeGreaterThan(0);
            expect(characters[0].name).toContain('Rick');
            console.log(`✓ Found ${characters.length} characters with "Rick"`);
        });
        await test.step('Search for Morty Smith', async () => {
            const characters = await service.searchCharactersByName('Morty');
            expect(characters.length).toBeGreaterThan(0);
            expect(characters.some((c) => c.name.includes('Morty'))).toBeTruthy();
            console.log(`✓ Found Morty in results`);
        });
        await test.step('Validate search results have complete data', async () => {
            const characters = await service.searchCharactersByName('Beth');
            characters.forEach((character) => {
                expect(character.id).toBeDefined();
                expect(character.name).toBeDefined();
                expect(character.status).toBeDefined();
            });
            console.log(`✓ All search results validated`);
        });
    });
    test('Step 4: Filter characters by status', async () => {
        await test.step('Get alive characters', async () => {
            const characters = await service.getCharactersByStatus('alive');
            expect(characters.length).toBeGreaterThan(0);
            characters.forEach((c) => {
                expect(c.status).toBe('Alive');
            });
            console.log(`✓ Retrieved ${characters.length} alive characters`);
        });
        await test.step('Get dead characters', async () => {
            const characters = await service.getCharactersByStatus('dead');
            expect(characters.length).toBeGreaterThan(0);
            characters.forEach((c) => {
                expect(c.status).toBe('Dead');
            });
            console.log(`✓ Retrieved ${characters.length} dead characters`);
        });
        await test.step('Get unknown status characters', async () => {
            const characters = await service.getCharactersByStatus('unknown');
            expect(characters.length).toBeGreaterThan(0);
            characters.forEach((c) => {
                expect(c.status).toBe('unknown');
            });
            console.log(`✓ Retrieved ${characters.length} unknown status characters`);
        });
    });
    test('Step 5: Validate nested origin and location objects', async () => {
        await test.step('Fetch character with nested data', async () => {
            const character = await service.getCharacterById(1);
            expect(character.origin).toBeDefined();
            expect(character.location).toBeDefined();
            console.log(`✓ Character has nested objects`);
        });
        await test.step('Validate origin structure', async () => {
            const character = await service.getCharacterById(2);
            expect(character.origin.name).toBeDefined();
            expect(character.origin.url).toBeDefined();
            console.log(`✓ Origin structure: ${character.origin.name}`);
        });
        await test.step('Validate location structure', async () => {
            const character = await service.getCharacterById(3);
            expect(character.location.name).toBeDefined();
            expect(character.location.url).toBeDefined();
            console.log(`✓ Location structure: ${character.location.name}`);
        });
    });
    test('Step 6: Get locations from API', async () => {
        await test.step('Fetch all locations', async () => {
            const data = await service.getLocations(1);
            expect(data.results).toBeDefined();
            expect(data.results.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${data.results.length} locations`);
        });
        await test.step('Validate location structure', async () => {
            const data = await service.getLocations(1);
            data.results.forEach((location) => {
                expect(location.id).toBeDefined();
                expect(location.name).toBeDefined();
                expect(location.type).toBeDefined();
            });
            console.log(`✓ Location structures validated`);
        });
    });
    test('Step 7: Get episodes from API', async () => {
        await test.step('Fetch all episodes', async () => {
            const data = await service.getEpisodes(1);
            expect(data.results).toBeDefined();
            expect(data.results.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${data.results.length} episodes`);
        });
        await test.step('Validate episode structure', async () => {
            const data = await service.getEpisodes(1);
            data.results.forEach((episode) => {
                expect(episode.id).toBeDefined();
                expect(episode.name).toBeDefined();
                expect(episode.air_date).toBeDefined();
                expect(episode.episode).toBeDefined();
            });
            console.log(`✓ Episode structures validated`);
        });
    });
    test('Step 8: Test character-location workflow', async () => {
        await test.step('Get character with location', async () => {
            const character = await service.getCharacterById(1);
            expect(character.location.name).toBeTruthy();
            console.log(`✓ Character location: ${character.location.name}`);
        });
        await test.step('Verify location consistency', async () => {
            const character = await service.getCharacterById(1);
            expect(character.location.url).toContain('/location/');
            console.log(`✓ Location URL format valid`);
        });
        await test.step('Get origin location', async () => {
            const character = await service.getCharacterById(2);
            expect(character.origin.name).toBeTruthy();
            console.log(`✓ Character origin: ${character.origin.name}`);
        });
    });
    test('Step 9: Comprehensive filtering - Multi-filter aggregation', async () => {
        await test.step('1. Get all alive characters', async () => {
            const alive = await service.getCharactersByStatus('alive');
            expect(alive.length).toBeGreaterThan(0);
            console.log(`✓ Step 1: Found ${alive.length} alive characters`);
        });
        await test.step('2. Filter alive characters by species', async () => {
            const alive = await service.getCharactersByStatus('alive');
            const humanAlive = alive.filter((c) => c.species === 'Human');
            expect(humanAlive.length).toBeGreaterThan(0);
            console.log(`✓ Step 2: Found ${humanAlive.length} alive humans`);
        });
        await test.step('3. Search within filtered results', async () => {
            const results = await service.searchCharactersByName('Rick');
            const aliveRicks = results.filter((c) => c.status === 'Alive');
            expect(aliveRicks.length).toBeGreaterThan(0);
            console.log(`✓ Step 3: Found ${aliveRicks.length} alive Ricks`);
        });
        await test.step('4. Aggregate statistics', async () => {
            const data = await service.getCharactersBySpecies();
            expect(Object.keys(data).length).toBeGreaterThan(0);
            console.log(`✓ Step 4: Found ${Object.keys(data).length} different species`);
        });
    });
    test('Step 10: Complete character discovery workflow', async () => {
        await test.step('1. Fetch character', async () => {
            const character = await service.getCharacterById(1);
            expect(character.name).toBeTruthy();
            console.log(`✓ Step 1: Character fetched - ${character.name}`);
        });
        await test.step('2. Get character origin', async () => {
            const character = await service.getCharacterById(1);
            expect(character.origin.name).toBeTruthy();
            console.log(`✓ Step 2: Origin - ${character.origin.name}`);
        });
        await test.step('3. Get character location', async () => {
            const character = await service.getCharacterById(1);
            expect(character.location.name).toBeTruthy();
            console.log(`✓ Step 3: Location - ${character.location.name}`);
        });
        await test.step('4. Search for similar characters', async () => {
            const baseCharacter = await service.getCharacterById(1);
            const searchResults = await service.searchCharactersByName(baseCharacter.name.split(' ')[0]);
            expect(searchResults.length).toBeGreaterThan(0);
            console.log(`✓ Step 4: Found ${searchResults.length} similar characters`);
        });
        await test.step('5. Validate character relationships', async () => {
            const character = await service.getCharacterById(1);
            expect(character.episode).toBeDefined();
            expect(character.episode.length).toBeGreaterThan(0);
            console.log(`✓ Step 5: Character appears in ${character.episode.length} episodes`);
        });
        console.log(`✓ Complete character discovery workflow validated`);
    });
});
