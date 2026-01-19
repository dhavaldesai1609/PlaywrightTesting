import { test, expect } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '@helpers/apiValidation';
/**
 * Dog API Tests
 * Tests simple REST endpoints, list operations, filtering
 * Base URL: https://dog.ceo/api
 */
test.describe('Dog API - Simple Endpoints & List Operations Examples', () => {
    const baseUrl = 'https://dog.ceo/api';
    test('GET /breeds/list/all - Get all dog breeds', async ({ request }) => {
        await test.step('Test 1: GET all dog breeds', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breeds/list/all`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /breeds/list/all');
            // Validate response structure
            expect(data.status).toBe('success');
            expect(data.message).toBeDefined();
            expect(typeof data.message).toBe('object');
            // Validate breeds is an object with arrays (sub-breeds)
            const breeds = Object.keys(data.message);
            APIResponseValidator.validateArrayNotEmpty(breeds, 'dog breeds');
            // Validate sub-breeds structure
            Object.entries(data.message).forEach(([breed, subBreeds]) => {
                expect(Array.isArray(subBreeds)).toBeTruthy();
                // Some breeds have sub-breeds, some don't
                expect(subBreeds.length).toBeGreaterThanOrEqual(0);
            });
            console.log(`✓ Retrieved ${breeds.length} dog breeds`);
        });
    });
    test('GET /breed/:breed/images - Get images for specific breed', async ({ request }) => {
        await test.step('Test 2: GET images for a specific breed', async () => {
            const builder = new APIRequestBuilder(request);
            const breed = 'labrador';
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/images`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /breed/${breed}/images`);
            // Validate response
            expect(data.status).toBe('success');
            expect(Array.isArray(data.message)).toBeTruthy();
            // Validate image URLs
            APIResponseValidator.validateArrayNotEmpty(data.message, `images for ${breed}`);
            data.message.forEach(imageUrl => {
                expect(imageUrl).toMatch(/\.(jpg|jpeg|png|gif)$/i);
                expect(imageUrl).toContain('https://');
            });
            console.log(`✓ Retrieved ${data.message.length} ${breed} images`);
        });
    });
    test('GET /breed/:breed/:sub_breed/images - Get sub-breed images', async ({ request }) => {
        await test.step('Test 3: GET images for a sub-breed', async () => {
            const builder = new APIRequestBuilder(request);
            const breed = 'poodle';
            const subBreed = 'standard';
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/${subBreed}/images`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            // Validate response
            expect(data.status).toBe('success');
            expect(Array.isArray(data.message)).toBeTruthy();
            // Validate image URLs
            APIResponseValidator.validateArrayNotEmpty(data.message, `${subBreed} ${breed} images`);
            data.message.forEach(imageUrl => {
                expect(imageUrl).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            });
            console.log(`✓ Retrieved ${data.message.length} ${subBreed} ${breed} images`);
        });
    });
    test('GET /breed/:breed/list - Get sub-breeds for a breed', async ({ request }) => {
        await test.step('Test 4: GET sub-breeds list', async () => {
            const builder = new APIRequestBuilder(request);
            const breed = 'poodle';
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/list`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            // Validate response
            expect(data.status).toBe('success');
            expect(Array.isArray(data.message)).toBeTruthy();
            // Validate sub-breeds
            data.message.forEach(subBreed => {
                expect(typeof subBreed).toBe('string');
                expect(subBreed.length).toBeGreaterThan(0);
            });
            console.log(`✓ Breed "${breed}" has ${data.message.length} sub-breeds: ${data.message.join(', ')}`);
        });
    });
    test('GET /breed/:breed/images/random/:num - Get random breed images', async ({ request }) => {
        await test.step('Test 5: GET random images from breed', async () => {
            const builder = new APIRequestBuilder(request);
            const breed = 'labrador'; // Use valid breed name
            const count = 3;
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/images/random/${count}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            // Validate response
            expect(data.status).toBe('success');
            expect(Array.isArray(data.message)).toBeTruthy();
            expect(data.message.length).toBe(count);
            // Validate each URL is valid
            APIResponseValidator.validateArrayItems(data.message, (url) => url.includes('https://') && /\.(jpg|jpeg|png|gif)$/i.test(url), 'for valid image URLs');
            console.log(`✓ Retrieved ${count} random ${breed} images`);
        });
    });
    test('GET /image/random - Get single random dog image', async ({ request }) => {
        await test.step('Test 6: GET random image from any breed', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/breeds/image/random`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            // Validate response
            expect(data.status).toBe('success');
            expect(typeof data.message).toBe('string');
            expect(data.message).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            console.log(`✓ Random image: ${data.message}`);
        });
    });
    test('GET /images/random/:number - Get multiple random images', async ({ request }) => {
        await test.step('Test 7: GET multiple random images', async () => {
            const builder = new APIRequestBuilder(request);
            const count = 5;
            const { response, data } = await builder.getAndValidate(`${baseUrl}/images/random/${count}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            // Validate response
            expect(data.status).toBe('success');
            expect(Array.isArray(data.message)).toBeTruthy();
            expect(data.message.length).toBe(count);
            // Validate all URLs
            data.message.forEach(url => {
                expect(url).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            });
            console.log(`✓ Retrieved ${count} random dog images`);
        });
    });
    test('Comprehensive breed discovery workflow', async ({ request }) => {
        await test.step('Test 8: Complete breed exploration workflow', async () => {
            const builder = new APIRequestBuilder(request);
            // Step 1: Get all breeds
            const { data: allBreedsData } = await builder.getAndValidate(`${baseUrl}/breeds/list/all`);
            const breeds = Object.keys(allBreedsData.message);
            // Step 2: Get details for a few breeds
            const sampleBreeds = breeds.slice(0, 3);
            const breedDetails = {};
            for (const breed of sampleBreeds) {
                const { data: breedData } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/list`);
                const subBreeds = breedData.message;
                const { data: imagesData } = await builder.getAndValidate(`${baseUrl}/breed/${breed}/images`);
                const imageCount = imagesData.message.length;
                breedDetails[breed] = {
                    subBreeds: subBreeds.length,
                    images: imageCount
                };
            }
            // Validate workflow data
            expect(Object.keys(breedDetails).length).toBe(sampleBreeds.length);
            console.log(`✓ Breed discovery complete:`);
            console.log(`  Total breeds: ${breeds.length}`);
            console.log(`  Sample breed details:`, breedDetails);
        });
    });
    test('Data consistency - Compare endpoints', async ({ request }) => {
        await test.step('Test 9: Validate data consistency across endpoints', async () => {
            const builder = new APIRequestBuilder(request);
            // Get breed from list
            const { data: listData } = await builder.getAndValidate(`${baseUrl}/breeds/list/all`);
            const allBreeds = Object.keys(listData.message);
            // Verify a breed works in image endpoint
            const testBreed = allBreeds[0];
            const { response: imageRes } = await builder.getAndValidate(`${baseUrl}/breed/${testBreed}/images`);
            APIResponseValidator.validateStatusCode(imageRes.status(), 200);
            // Verify sub-breed endpoint if sub-breeds exist
            if (listData.message[testBreed].length > 0) {
                const subBreed = listData.message[testBreed][0];
                const { response: subRes } = await builder.getAndValidate(`${baseUrl}/breed/${testBreed}/${subBreed}/images`);
                APIResponseValidator.validateStatusCode(subRes.status(), 200);
            }
            console.log(`✓ Data consistency validated for breed: ${testBreed}`);
        });
    });
    test('Performance validation - Multiple endpoint calls', async ({ request }) => {
        await test.step('Test 10: Performance across different endpoints', async () => {
            const builder = new APIRequestBuilder(request);
            const endpoints = [
                `${baseUrl}/breeds/list/all`,
                `${baseUrl}/breed/labrador/images`,
                `${baseUrl}/breed/poodle/list`,
                `${baseUrl}/image/random`,
                `${baseUrl}/images/random/3`
            ];
            const times = [];
            for (const endpoint of endpoints) {
                const { responseTime } = await builder.getAndValidate(endpoint);
                times.push(responseTime);
                APIResponseValidator.validateResponseTime(responseTime, 5000);
            }
            const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
            console.log(`✓ Performance validation complete`);
            console.log(`  Average response time: ${avgTime.toFixed(2)}ms`);
            console.log(`  Min: ${Math.min(...times)}ms, Max: ${Math.max(...times)}ms`);
        });
    });
});
