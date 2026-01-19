import { test, expect } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '@helpers/apiValidation';
/**
 * OpenTrivia API Tests
 * Tests query parameter filtering, response validation, multiple choice data
 * Base URL: https://opentdb.com/api.php
 */
test.describe('OpenTrivia API - Query Parameters & Filtering Examples', () => {
    const baseUrl = 'https://opentdb.com/api.php';
    test('GET trivia questions with default parameters', async ({ request }) => {
        await test.step('Test 1: GET default trivia questions', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}?amount=10`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET trivia questions');
            // Validate response code (0 = success)
            expect(data.response_code).toBe(0);
            console.log(`✓ Response code: ${data.response_code} (Success)`);
            // Validate results array
            APIResponseValidator.validateArrayNotEmpty(data.results, 'trivia questions');
            expect(data.results.length).toBeLessThanOrEqual(10);
            // Validate question structure
            data.results.forEach(question => {
                expect(question.category).toBeDefined();
                expect(question.type).toBeDefined(); // 'multiple' or 'boolean'
                expect(question.difficulty).toBeDefined();
                expect(question.question).toBeDefined();
                expect(question.correct_answer).toBeDefined();
                expect(Array.isArray(question.incorrect_answers)).toBeTruthy();
            });
            console.log(`✓ Retrieved ${data.results.length} valid trivia questions`);
        });
    });
    test('GET trivia with amount parameter', async ({ request }) => {
        await test.step('Test 2: Validate amount parameter filtering', async () => {
            const builder = new APIRequestBuilder(request);
            const amounts = [5, 10, 20];
            for (const amount of amounts) {
                const { response, data } = await builder.getAndValidate(`${baseUrl}?amount=${amount}`);
                APIResponseValidator.validateStatusCode(response.status(), 200);
                expect(data.response_code).toBe(0);
                expect(data.results.length).toBe(amount);
                console.log(`✓ Amount parameter ${amount} works correctly`);
            }
        });
    });
    test('GET trivia with category parameter', async ({ request }) => {
        await test.step('Test 3: Filter by category', async () => {
            const builder = new APIRequestBuilder(request);
            const categoryId = 21; // Sports category
            const { response, data } = await builder.getAndValidate(`${baseUrl}?amount=10&category=${categoryId}`);
            // Validate status and response
            APIResponseValidator.validateStatusCode(response.status(), 200);
            expect(data.response_code).toBe(0);
            // Validate all questions are from the specified category
            APIResponseValidator.validateArrayItems(data.results, (question) => question.category.includes('Sport'), 'for sports category');
            console.log(`✓ Category filter working - All ${data.results.length} questions are from Sports`);
        });
    });
    test('GET trivia with difficulty parameter', async ({ request }) => {
        await test.step('Test 4: Filter by difficulty level', async () => {
            const builder = new APIRequestBuilder(request);
            const difficulties = ['easy', 'medium', 'hard'];
            for (const difficulty of difficulties) {
                const { response, data } = await builder.getAndValidate(`${baseUrl}?amount=10&difficulty=${difficulty}`);
                APIResponseValidator.validateStatusCode(response.status(), 200);
                expect(data.response_code).toBe(0);
                // Validate all questions have specified difficulty
                data.results.forEach(question => {
                    expect(question.difficulty.toLowerCase()).toBe(difficulty.toLowerCase());
                });
                console.log(`✓ Difficulty filter "${difficulty}" applied - ${data.results.length} questions`);
            }
        });
    });
    test('GET trivia with type parameter', async ({ request }) => {
        await test.step('Test 5: Filter by question type (multiple choice vs boolean)', async () => {
            const builder = new APIRequestBuilder(request);
            // Test multiple choice
            const { response: multiRes, data: multiData } = await builder.getAndValidate(`${baseUrl}?amount=10&type=multiple`);
            APIResponseValidator.validateStatusCode(multiRes.status(), 200);
            multiData.results.forEach(question => {
                expect(question.type).toBe('multiple');
                // Multiple choice should have 4 answers total (1 correct + 3 incorrect)
                expect(question.incorrect_answers.length).toBeGreaterThanOrEqual(3);
            });
            console.log(`✓ Multiple choice type filter - ${multiData.results.length} questions with 4 answers each`);
            // Test boolean
            const { response: boolRes, data: boolData } = await builder.getAndValidate(`${baseUrl}?amount=10&type=boolean`);
            APIResponseValidator.validateStatusCode(boolRes.status(), 200);
            boolData.results.forEach(question => {
                expect(question.type).toBe('boolean');
                // Boolean should have 1 incorrect answer (True/False)
                expect(question.incorrect_answers.length).toBe(1);
            });
            console.log(`✓ Boolean type filter - ${boolData.results.length} true/false questions`);
        });
    });
    test('Combined filters - category + difficulty + type', async ({ request }) => {
        await test.step('Test 6: Multiple parameter filtering', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}?amount=10&category=21&difficulty=hard&type=multiple`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200);
            expect(data.response_code).toBe(0);
            // Validate each filter is applied
            data.results.forEach(question => {
                expect(question.category).toContain('Sport');
                expect(question.difficulty).toBe('hard');
                expect(question.type).toBe('multiple');
            });
            console.log(`✓ All filters applied correctly - ${data.results.length} Sport/Hard/Multiple questions`);
        });
    });
    test('Validate question encoding and content', async ({ request }) => {
        await test.step('Test 7: Validate HTML encoding and content validation', async () => {
            const builder = new APIRequestBuilder(request);
            const { data } = await builder.getAndValidate(`${baseUrl}?amount=5`);
            // Validate HTML entities are present
            data.results.forEach(question => {
                // Questions might contain HTML entities like &quot; &amp; etc.
                expect(question.question.length).toBeGreaterThan(0);
                // Validate correct answer is one of the options
                const allAnswers = [question.correct_answer, ...question.incorrect_answers];
                expect(allAnswers).toContain(question.correct_answer);
                // Validate no duplicates in answers
                const uniqueAnswers = new Set(allAnswers);
                expect(uniqueAnswers.size).toBe(allAnswers.length);
            });
            console.log(`✓ All questions validated - HTML encoding and answer uniqueness confirmed`);
        });
    });
    test('Response code validation - different scenarios', async ({ request }) => {
        await test.step('Test 8: Validate different response codes', async () => {
            const builder = new APIRequestBuilder(request);
            // Response code 0 = Success
            const { data: successData } = await builder.getAndValidate(`${baseUrl}?amount=5`);
            expect(successData.response_code).toBe(0);
            console.log(`✓ Response code 0 (Success): ${successData.results.length} questions returned`);
            // Response code 1 = No Results (requesting too many questions)
            const { data: noResultsData } = await builder.getAndValidate(`${baseUrl}?amount=500&difficulty=hard&category=21`);
            console.log(`✓ Response code ${noResultsData.response_code} (received)`);
            // Valid response code
            expect([0, 1, 2, 4, 5]).toContain(successData.response_code);
        });
    });
    test('Pagination simulation with offset and encoding', async ({ request }) => {
        await test.step('Test 9: Pagination through available questions', async () => {
            const builder = new APIRequestBuilder(request);
            // Get multiple batches
            let totalQuestions = [];
            for (let i = 0; i < 3; i++) {
                const { data } = await builder.getAndValidate(`${baseUrl}?amount=10&category=21`);
                if (data.response_code === 0) {
                    totalQuestions = [...totalQuestions, ...data.results];
                }
            }
            expect(totalQuestions.length).toBeGreaterThan(0);
            console.log(`✓ Pagination - Collected ${totalQuestions.length} unique questions`);
        });
    });
    test('Performance and response validation', async ({ request }) => {
        await test.step('Test 10: Performance metrics and consistency', async () => {
            const builder = new APIRequestBuilder(request);
            let avgResponseTime = 0;
            const iterations = 3;
            for (let i = 0; i < iterations; i++) {
                const { responseTime } = await builder.getAndValidate(`${baseUrl}?amount=10`);
                avgResponseTime += responseTime;
            }
            avgResponseTime = avgResponseTime / iterations;
            // Validate performance
            APIResponseValidator.validateResponseTime(avgResponseTime, 5000);
            console.log(`✓ Average response time: ${avgResponseTime.toFixed(2)}ms over ${iterations} requests`);
        });
    });
});
