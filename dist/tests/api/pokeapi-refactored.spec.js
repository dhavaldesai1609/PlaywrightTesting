import { test, expect } from '@playwright/test';
import { PokéAPIService } from '@services/pokeapiService';
/**
 * PokéAPI Tests - Service-Based Pattern
 * Uses PokéAPIService for reusable methods
 * Organized in systematic steps
 */
test.describe('PokéAPI - Service Pattern', () => {
    let service;
    test.beforeAll(async ({ playwright }) => {
        const context = await playwright.request.newContext();
        service = new PokéAPIService(context);
    });
    test('Step 1: Get paginated list of Pokémon', async () => {
        await test.step('Fetch Pokémon list with limit', async () => {
            const data = await service.getPokémonList(20, 0);
            expect(data.results).toBeDefined();
            expect(data.results.length).toBe(20);
            console.log(`✓ Retrieved ${data.results.length} Pokémon`);
        });
        await test.step('Validate pagination metadata', async () => {
            const data = await service.getPokémonList(10, 0);
            expect(data.count).toBeGreaterThan(0);
            expect(data.next).toBeTruthy();
            console.log(`✓ Pagination metadata valid - Count: ${data.count}`);
        });
    });
    test('Step 2: Get single Pokémon by ID', async () => {
        await test.step('Fetch Pokémon with valid ID', async () => {
            const pokemon = await service.getPokémonById(1);
            expect(pokemon.id).toBe(1);
            expect(pokemon.name).toBe('bulbasaur');
            console.log(`✓ Fetched Pokémon: ${pokemon.name}`);
        });
        await test.step('Validate Pokémon structure', async () => {
            const pokemon = await service.getPokémonById(2);
            expect(pokemon.height).toBeDefined();
            expect(pokemon.weight).toBeDefined();
            expect(pokemon.types).toBeDefined();
            console.log(`✓ Pokémon structure validated`);
        });
    });
    test('Step 3: Get Pokémon with type information', async () => {
        await test.step('Fetch Pokémon of specific type', async () => {
            const typeData = await service.getTypeById(1);
            expect(typeData.name).toBe('normal');
            expect(typeData.pokemon).toBeDefined();
            expect(typeData.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved type: ${typeData.name} with ${typeData.pokemon.length} Pokémon`);
        });
        await test.step('Validate type Pokémon list', async () => {
            const typeData = await service.getTypeById(2);
            typeData.pokemon.forEach((entry) => {
                expect(entry.pokemon.name).toBeDefined();
                expect(entry.pokemon.url).toBeDefined();
            });
            console.log(`✓ Type Pokémon list validated`);
        });
    });
    test('Step 4: Get Pokémon with ability information', async () => {
        await test.step('Fetch Pokémon with specific ability', async () => {
            const abilityData = await service.getAbilityById(1);
            expect(abilityData.name).toBeTruthy();
            expect(abilityData.pokemon).toBeDefined();
            expect(abilityData.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ability: ${abilityData.name}`);
        });
        await test.step('Validate ability details', async () => {
            const abilityData = await service.getAbilityById(2);
            expect(abilityData.effect_entries).toBeDefined();
            console.log(`✓ Ability details validated`);
        });
    });
    test('Step 5: Validate Pokémon nested structures', async () => {
        await test.step('Fetch Pokémon and validate types array', async () => {
            const pokemon = await service.getPokémonById(1);
            expect(pokemon.types).toBeDefined();
            expect(pokemon.types.length).toBeGreaterThan(0);
            pokemon.types.forEach((typeObj) => {
                expect(typeObj.type).toBeDefined();
                expect(typeObj.type.name).toBeTruthy();
            });
            console.log(`✓ Types array validated - Count: ${pokemon.types.length}`);
        });
        await test.step('Validate abilities array', async () => {
            const pokemon = await service.getPokémonById(3);
            expect(pokemon.abilities).toBeDefined();
            expect(pokemon.abilities.length).toBeGreaterThan(0);
            pokemon.abilities.forEach((abilityObj) => {
                expect(abilityObj.ability).toBeDefined();
                expect(abilityObj.is_hidden).toBeDefined();
            });
            console.log(`✓ Abilities array validated - Count: ${pokemon.abilities.length}`);
        });
        await test.step('Validate stats array structure', async () => {
            const pokemon = await service.getPokémonById(4);
            expect(pokemon.stats).toBeDefined();
            expect(pokemon.stats.length).toBeGreaterThan(0);
            pokemon.stats.forEach((statObj) => {
                expect(statObj.stat).toBeDefined();
                expect(statObj.base_stat).toBeDefined();
                expect(typeof statObj.base_stat).toBe('number');
            });
            console.log(`✓ Stats array validated - Count: ${pokemon.stats.length}`);
        });
    });
    test('Step 6: Get Pokémon by type with comparative analysis', async () => {
        await test.step('Fetch Pokémon of fire type', async () => {
            const pokemonByType = await service.getPokémonByType(10, 3);
            expect(Object.keys(pokemonByType).length).toBe(3);
            console.log(`✓ Retrieved ${Object.keys(pokemonByType).length} fire-type Pokémon`);
        });
        await test.step('Validate comparative metrics', async () => {
            const pokemonByType = await service.getPokémonByType(10, 3);
            Object.entries(pokemonByType).forEach(([name, data]) => {
                expect(data.hp).toBeDefined();
                expect(data.weight).toBeDefined();
                expect(typeof data.hp).toBe('number');
            });
            console.log(`✓ Comparative metrics validated`);
        });
    });
    test('Step 7: Test type filtering workflow', async () => {
        await test.step('Get water type Pokémon', async () => {
            const typeData = await service.getTypeById(11);
            expect(typeData.name).toBe('water');
            expect(typeData.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Water type has ${typeData.pokemon.length} Pokémon`);
        });
        await test.step('Get electric type Pokémon', async () => {
            const typeData = await service.getTypeById(13);
            expect(typeData.name).toBe('electric');
            expect(typeData.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Electric type has ${typeData.pokemon.length} Pokémon`);
        });
        await test.step('Compare type distributions', async () => {
            const waterType = await service.getTypeById(11);
            const electricType = await service.getTypeById(13);
            expect(waterType.pokemon.length).toBeGreaterThan(0);
            expect(electricType.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Types comparison complete`);
        });
    });
    test('Step 8: Test ability filtering', async () => {
        await test.step('Get Pokémon with ability-1', async () => {
            const abilityData = await service.getAbilityById(1);
            expect(abilityData.pokemon).toBeDefined();
            console.log(`✓ Ability data retrieved`);
        });
        await test.step('Validate ability Pokémon structure', async () => {
            const abilityData = await service.getAbilityById(2);
            abilityData.pokemon.forEach((entry) => {
                expect(entry.pokemon).toBeDefined();
                expect(entry.is_hidden).toBeDefined();
            });
            console.log(`✓ Ability Pokémon structure validated`);
        });
    });
    test('Step 9: Get Pokémon with multiple filtering options', async () => {
        await test.step('Fetch list with custom limit', async () => {
            const data1 = await service.getPokémonList(5, 0);
            const data2 = await service.getPokémonList(10, 0);
            expect(data1.results.length).toBe(5);
            expect(data2.results.length).toBe(10);
            console.log(`✓ Different limits work correctly`);
        });
        await test.step('Fetch list with offset', async () => {
            const data = await service.getPokémonList(10, 20);
            expect(data.results.length).toBe(10);
            expect(data.results[0].name).not.toBe('bulbasaur');
            console.log(`✓ Offset pagination works`);
        });
        await test.step('Combine filters and validate uniqueness', async () => {
            const data1 = await service.getPokémonList(10, 0);
            const data2 = await service.getPokémonList(10, 10);
            const names1 = data1.results.map((p) => p.name);
            const names2 = data2.results.map((p) => p.name);
            const intersection = names1.filter((n) => names2.includes(n));
            expect(intersection.length).toBe(0);
            console.log(`✓ No overlap between paginated results`);
        });
    });
    test('Step 10: Comprehensive workflow - Type discovery', async () => {
        await test.step('1. Fetch type information', async () => {
            const typeData = await service.getTypeById(1);
            expect(typeData.name).toBeTruthy();
            console.log(`✓ Step 1: Type fetched - ${typeData.name}`);
        });
        await test.step('2. Get Pokémon list of type', async () => {
            const typeData = await service.getTypeById(1);
            expect(typeData.pokemon.length).toBeGreaterThan(0);
            console.log(`✓ Step 2: Found ${typeData.pokemon.length} Pokémon`);
        });
        await test.step('3. Fetch specific Pokémon details', async () => {
            const pokemon = await service.getPokémonById(1);
            expect(pokemon.name).toBeTruthy();
            console.log(`✓ Step 3: Pokémon details fetched - ${pokemon.name}`);
        });
        await test.step('4. Validate complete structure', async () => {
            const pokemon = await service.getPokémonById(1);
            expect(pokemon.types).toBeDefined();
            expect(pokemon.abilities).toBeDefined();
            expect(pokemon.stats).toBeDefined();
            console.log(`✓ Step 4: Complete structure validated`);
        });
        await test.step('5. Get comparative data for type', async () => {
            const pokemonByType = await service.getPokémonByType(1, 3);
            expect(Object.keys(pokemonByType).length).toBe(3);
            console.log(`✓ Step 5: Comparative analysis complete`);
        });
        console.log(`✓ Complete type discovery workflow validated`);
    });
});
