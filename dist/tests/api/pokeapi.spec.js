import { test, expect } from '@playwright/test';
import { validateWithSchema } from '@helpers/schema';
import { APIResponseValidator, APIRequestBuilder } from '@helpers/apiValidation';
import pokeapiSchemas from '@contracts/pokeapi.schema.json';
/**
 * PokéAPI Tests
 * Tests complex nested data, pagination, filtering, and data validation
 * Base URL: https://pokeapi.co/api/v2
 */
test.describe('PokéAPI - Complex Nested Data & Pagination Examples', () => {
    const baseUrl = 'https://pokeapi.co/api/v2';
    test('GET /pokemon - List all Pokémon with pagination', async ({ request }) => {
        await test.step('Test 1: GET Pokémon list with pagination', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/pokemon?limit=20&offset=0`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /pokemon');
            // Validate pagination metadata
            APIResponseValidator.validatePaginationMetadata(data);
            expect(data.count).toBeGreaterThan(0);
            expect(data.results.length).toBe(20);
            // Validate structure
            APIResponseValidator.validateArrayNotEmpty(data.results);
            data.results.forEach(pokemon => {
                expect(pokemon.name).toBeDefined();
                expect(pokemon.url).toBeDefined();
            });
            console.log(`✓ Pagination works - Total: ${data.count}, Retrieved: ${data.results.length}`);
        });
    });
    test('GET /pokemon with offset filtering', async ({ request }) => {
        await test.step('Test 2: GET Pokémon list with offset (filtering)', async () => {
            const builder = new APIRequestBuilder(request);
            // Get first page
            const { data: page1 } = await builder.getAndValidate(`${baseUrl}/pokemon?limit=10&offset=0`);
            const firstPokemon = page1.results[0].name;
            // Get second page
            const { data: page2 } = await builder.getAndValidate(`${baseUrl}/pokemon?limit=10&offset=10`);
            const offsetPokemon = page2.results[0].name;
            // Verify different results
            expect(firstPokemon).not.toBe(offsetPokemon);
            console.log(`✓ Pagination offset working - Page 1: ${firstPokemon}, Page 2: ${offsetPokemon}`);
        });
    });
    test('GET /pokemon/:id - Single Pokémon with complex nested data', async ({ request }) => {
        await test.step('Test 3: GET single Pokémon with nested arrays and objects', async () => {
            const pokemonId = 1; // Bulbasaur
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/pokemon/${pokemonId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /pokemon/${pokemonId}`);
            // Validate against schema
            validateWithSchema(pokeapiSchemas.pokemon, data);
            // Validate basic fields
            APIResponseValidator.validateRequiredFields(data, ['id', 'name', 'height', 'weight']);
            expect(data.name).toBe('bulbasaur');
            console.log(`✓ Pokémon ${data.name} retrieved and validated`);
        });
    });
    test('Complex nested data - Types array structure', async ({ request }) => {
        await test.step('Test 4: Validate nested types array', async () => {
            const pokemonId = 1;
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}/pokemon/${pokemonId}`);
            // Validate types is array
            expect(Array.isArray(data.types)).toBeTruthy();
            expect(data.types.length).toBeGreaterThan(0);
            // Validate each type object
            data.types.forEach(typeObj => {
                expect(typeObj.slot).toBeDefined();
                expect(typeObj.type).toBeDefined();
                expect(typeObj.type.name).toBeDefined();
                expect(typeObj.type.url).toBeDefined();
            });
            console.log(`✓ Types nested structure validated - ${data.types.length} types found`);
            data.types.forEach(t => console.log(`  - Type: ${t.type.name}`));
        });
    });
    test('Complex nested data - Abilities array structure', async ({ request }) => {
        await test.step('Test 5: Validate nested abilities with detailed structure', async () => {
            const pokemonId = 1;
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}/pokemon/${pokemonId}`);
            // Validate abilities
            expect(Array.isArray(data.abilities)).toBeTruthy();
            expect(data.abilities.length).toBeGreaterThan(0);
            // Validate each ability object
            data.abilities.forEach(abilityObj => {
                expect(abilityObj.is_hidden).toBeDefined();
                expect(typeof abilityObj.is_hidden).toBe('boolean');
                expect(abilityObj.slot).toBeDefined();
                expect(abilityObj.ability).toBeDefined();
                expect(abilityObj.ability.name).toBeDefined();
            });
            console.log(`✓ Abilities nested structure validated - ${data.abilities.length} abilities found`);
            data.abilities.forEach(a => console.log(`  - Ability: ${a.ability.name} (Hidden: ${a.is_hidden})`));
        });
    });
    test('Complex nested data - Stats array structure', async ({ request }) => {
        await test.step('Test 6: Validate nested stats with proper typing', async () => {
            const pokemonId = 1;
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}/pokemon/${pokemonId}`);
            // Validate stats array
            expect(Array.isArray(data.stats)).toBeTruthy();
            expect(data.stats.length).toBeGreaterThan(0);
            // Validate each stat
            data.stats.forEach(statObj => {
                APIResponseValidator.validateFieldTypes(statObj, {
                    'base_stat': 'number',
                    'effort': 'number'
                });
                expect(statObj.stat).toBeDefined();
                expect(statObj.stat.name).toBeDefined();
            });
            // Validate specific stats
            const hpStat = data.stats.find(s => s.stat.name === 'hp');
            expect(hpStat).toBeDefined();
            expect(hpStat.base_stat).toBeGreaterThan(0);
            console.log(`✓ Stats validated - ${data.stats.length} stats, HP: ${hpStat.base_stat}`);
        });
    });
    test('GET /type/:id - Type filtering and relationships', async ({ request }) => {
        await test.step('Test 7: GET Pokémon type with relationships', async () => {
            const typeId = 1; // Normal type
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/type/${typeId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /type/{id}');
            // Validate response structure
            expect(data.id).toBe(typeId);
            expect(data.name).toBeDefined();
            expect(Array.isArray(data.pokemon)).toBeTruthy();
            // Validate pokemon in this type
            APIResponseValidator.validateArrayNotEmpty(data.pokemon, `Pokémon with type ${data.name}`);
            // Validate each pokemon entry has pokemon object with name
            data.pokemon.forEach(entry => {
                expect(entry.pokemon).toBeDefined();
                expect(entry.pokemon.name).toBeDefined();
            });
            console.log(`✓ Type ${data.name} has ${data.pokemon.length} Pokémon`);
        });
    });
    test('GET /ability/:id - Ability details with Pokémon list', async ({ request }) => {
        await test.step('Test 8: GET ability with filtered Pokémon', async () => {
            const abilityId = 1; // Static
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/ability/${abilityId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /ability/{id}');
            // Validate structure
            expect(data.id).toBe(abilityId);
            expect(data.name).toBeDefined();
            expect(Array.isArray(data.pokemon)).toBeTruthy();
            // Validate pokemon with this ability
            data.pokemon.forEach(entry => {
                expect(entry.pokemon).toBeDefined();
                expect(entry.pokemon.name).toBeDefined();
                expect(entry.is_hidden).toBeDefined();
            });
            console.log(`✓ Ability ${data.name} found in ${data.pokemon.length} Pokémon`);
        });
    });
    test('Comparative analysis - Type vs Stats', async ({ request }) => {
        await test.step('Test 9: Compare multiple Pokémon stats by type', async () => {
            const builder = new APIRequestBuilder(request);
            // Get Normal type Pokémon
            const { data: typeData } = await builder.getAndValidate(`${baseUrl}/type/1`);
            const normalTypePokemon = typeData.pokemon.slice(0, 3);
            // Get details for each
            const pokemonStats = {};
            for (const entry of normalTypePokemon) {
                const pokemonUrl = entry.pokemon.url.replace(/\/$/, '').split('/').pop();
                const { data: pokemonData } = await builder.getAndValidate(`${baseUrl}/pokemon/${pokemonUrl}`);
                const hpStat = pokemonData.stats.find(s => s.stat.name === 'hp');
                pokemonStats[pokemonData.name] = hpStat.base_stat;
            }
            // Validate collected data
            expect(Object.keys(pokemonStats).length).toBeGreaterThan(0);
            console.log(`✓ Comparison data collected:`, pokemonStats);
        });
    });
    test('Performance and list size validation', async ({ request }) => {
        await test.step('Test 10: Validate paginated response sizes', async () => {
            const builder = new APIRequestBuilder(request);
            // Test different limits
            const limits = [10, 20, 50];
            for (const limit of limits) {
                const { data } = await builder.getAndValidate(`${baseUrl}/pokemon?limit=${limit}`);
                expect(data.results.length).toBeLessThanOrEqual(limit);
                expect(data.next).toBeDefined(); // Should have next page
                expect(data.previous).toBeNull(); // First page should not have previous
                console.log(`✓ Limit ${limit} - Retrieved ${data.results.length} items, Total count: ${data.count}`);
            }
        });
    });
});
