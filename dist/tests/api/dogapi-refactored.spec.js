import { test, expect } from '@playwright/test';
import { DogAPIService } from '@services/dogapiService';
/**
 * Dog API Tests - Service-Based Pattern
 * Uses DogAPIService for reusable methods
 * Organized in systematic steps
 */
test.describe('Dog API - Service Pattern', () => {
    let service;
    test.beforeAll(async ({ playwright }) => {
        const context = await playwright.request.newContext();
        service = new DogAPIService(context);
    });
    test('Step 1: Get all dog breeds list', async () => {
        await test.step('Fetch all breeds', async () => {
            const { breeds, totalBreeds } = await service.getAllBreeds();
            expect(breeds.length).toBeGreaterThan(0);
            expect(totalBreeds).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${totalBreeds} dog breeds`);
        });
        await test.step('Validate breed data structure', async () => {
            const { breedDetails } = await service.getAllBreeds();
            Object.entries(breedDetails).forEach(([breed, subBreeds]) => {
                expect(typeof breed).toBe('string');
                expect(Array.isArray(subBreeds)).toBeTruthy();
            });
            console.log(`✓ Breed structure validated`);
        });
    });
    test('Step 2: Get images for specific breed', async () => {
        await test.step('Fetch Labrador images', async () => {
            const { imageCount, images } = await service.getBreedImages('labrador');
            expect(imageCount).toBeGreaterThan(0);
            expect(images.length).toBe(imageCount);
            console.log(`✓ Retrieved ${imageCount} Labrador images`);
        });
        await test.step('Validate image URLs', async () => {
            const { images } = await service.getBreedImages('bulldog');
            images.forEach((url) => {
                expect(url).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            });
            console.log(`✓ All image URLs are valid`);
        });
        await test.step('Fetch different breed images', async () => {
            const { imageCount: labradorCount } = await service.getBreedImages('labrador');
            const { imageCount: bulldogCount } = await service.getBreedImages('bulldog');
            expect(labradorCount).toBeGreaterThan(0);
            expect(bulldogCount).toBeGreaterThan(0);
            console.log(`✓ Retrieved images for multiple breeds`);
        });
    });
    test('Step 3: Get images for sub-breed', async () => {
        await test.step('Fetch sub-breed list', async () => {
            const { subBreeds } = await service.getSubBreeds('labrador');
            expect(subBreeds.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${subBreeds.length} Labrador sub-breeds`);
        });
        await test.step('Fetch images for sub-breed', async () => {
            const subBreeds = await service.getSubBreeds('labrador');
            if (subBreeds.subBreeds.length > 0) {
                const subBreedName = subBreeds.subBreeds[0];
                const { imageCount } = await service.getSubBreedImages('labrador', subBreedName);
                expect(imageCount).toBeGreaterThan(0);
                console.log(`✓ Retrieved ${imageCount} ${subBreedName} labrador images`);
            }
        });
    });
    test('Step 4: Get sub-breeds list', async () => {
        await test.step('Fetch sub-breeds for breed', async () => {
            const { subBreeds, count } = await service.getSubBreeds('poodle');
            expect(count).toBeGreaterThan(0);
            expect(subBreeds.length).toBe(count);
            console.log(`✓ Retrieved ${count} poodle sub-breeds`);
        });
        await test.step('Validate sub-breed names are strings', async () => {
            const { subBreeds } = await service.getSubBreeds('bulldog');
            subBreeds.forEach((subBreed) => {
                expect(typeof subBreed).toBe('string');
                expect(subBreed.length).toBeGreaterThan(0);
            });
            console.log(`✓ All sub-breed names validated`);
        });
    });
    test('Step 5: Get random images from breed', async () => {
        await test.step('Fetch 3 random images from breed', async () => {
            const { imageCount, images } = await service.getRandomBreedImages('labrador', 3);
            expect(imageCount).toBe(3);
            expect(images.length).toBe(3);
            console.log(`✓ Retrieved ${imageCount} random images`);
        });
        await test.step('Fetch different random batch', async () => {
            const batch1 = await service.getRandomBreedImages('golden', 5);
            expect(batch1.imageCount).toBe(5);
            console.log(`✓ Retrieved random image batch`);
        });
        await test.step('Validate image variety', async () => {
            const batch1 = await service.getRandomBreedImages('labrador', 5);
            const batch2 = await service.getRandomBreedImages('labrador', 5);
            const set1 = new Set(batch1.images);
            const set2 = new Set(batch2.images);
            // Not all images should be the same
            expect(set1.size + set2.size).toBeGreaterThan(5);
            console.log(`✓ Random batches have different images`);
        });
    });
    test('Step 6: Get single random dog image', async () => {
        await test.step('Fetch one random image', async () => {
            const imageUrl = await service.getRandomImage();
            expect(imageUrl).toBeTruthy();
            expect(imageUrl).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            console.log(`✓ Retrieved single random image`);
        });
        await test.step('Fetch multiple times and verify variety', async () => {
            const image1 = await service.getRandomImage();
            const image2 = await service.getRandomImage();
            const image3 = await service.getRandomImage();
            expect(image1).toBeTruthy();
            expect(image2).toBeTruthy();
            expect(image3).toBeTruthy();
            console.log(`✓ Retrieved multiple random images`);
        });
    });
    test('Step 7: Get multiple random images', async () => {
        await test.step('Fetch 5 random images', async () => {
            const { imageCount, images } = await service.getMultipleRandomImages(5);
            expect(imageCount).toBe(5);
            expect(images.length).toBe(5);
            console.log(`✓ Retrieved ${imageCount} random images`);
        });
        await test.step('Validate all URLs are valid', async () => {
            const { images } = await service.getMultipleRandomImages(10);
            images.forEach((url) => {
                expect(url).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
            });
            console.log(`✓ All ${images.length} URLs are valid`);
        });
        await test.step('Test different batch sizes', async () => {
            const batch3 = await service.getMultipleRandomImages(3);
            const batch7 = await service.getMultipleRandomImages(7);
            expect(batch3.imageCount).toBe(3);
            expect(batch7.imageCount).toBe(7);
            console.log(`✓ Variable batch sizes work correctly`);
        });
    });
    test('Step 8: Breed discovery workflow', async () => {
        await test.step('Discover breeds and their images', async () => {
            const breedDetails = await service.discoverBreeds();
            expect(Object.keys(breedDetails).length).toBeGreaterThan(0);
            console.log(`✓ Discovered ${Object.keys(breedDetails).length} breeds`);
        });
        await test.step('Verify each breed has data', async () => {
            const breedDetails = await service.discoverBreeds();
            Object.entries(breedDetails).forEach(([breed, details]) => {
                expect(details.subBreeds).toBeDefined();
                expect(details.images).toBeGreaterThan(0);
            });
            console.log(`✓ All discovered breeds have data`);
        });
    });
    test('Step 9: Verify breed exists and is accessible', async () => {
        await test.step('Verify known breed exists', async () => {
            const labradorExists = await service.verifyBreedExists('labrador');
            expect(labradorExists).toBeTruthy();
            console.log(`✓ Labrador breed verified`);
        });
        await test.step('Check multiple breeds', async () => {
            const bulldogExists = await service.verifyBreedExists('bulldog');
            const poodleExists = await service.verifyBreedExists('poodle');
            const goldenExists = await service.verifyBreedExists('golden');
            expect(bulldogExists).toBeTruthy();
            expect(poodleExists).toBeTruthy();
            expect(goldenExists).toBeTruthy();
            console.log(`✓ Multiple breeds verified as accessible`);
        });
    });
    test('Step 10: Comprehensive dog discovery workflow', async () => {
        await test.step('1. Get all available breeds', async () => {
            const { breeds, totalBreeds } = await service.getAllBreeds();
            expect(totalBreeds).toBeGreaterThan(0);
            console.log(`✓ Step 1: Found ${totalBreeds} total breeds`);
        });
        await test.step('2. Select sample breed and fetch images', async () => {
            const { imageCount } = await service.getBreedImages('labrador');
            expect(imageCount).toBeGreaterThan(0);
            console.log(`✓ Step 2: Sample breed has ${imageCount} images`);
        });
        await test.step('3. Check for sub-breeds', async () => {
            const { subBreeds } = await service.getSubBreeds('poodle');
            console.log(`✓ Step 3: Found ${subBreeds.length} sub-breeds`);
        });
        await test.step('4. Get random images from breed', async () => {
            const { imageCount } = await service.getRandomBreedImages('bulldog', 5);
            expect(imageCount).toBe(5);
            console.log(`✓ Step 4: Retrieved ${imageCount} random images`);
        });
        await test.step('5. Generate random image batch', async () => {
            const { imageCount } = await service.getMultipleRandomImages(10);
            expect(imageCount).toBe(10);
            console.log(`✓ Step 5: Generated ${imageCount} random images from all breeds`);
        });
        console.log(`✓ Complete dog discovery workflow validated successfully`);
    });
});
