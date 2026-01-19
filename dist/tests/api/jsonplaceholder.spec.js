import { test, expect } from '@playwright/test';
import { validateWithSchema } from '@helpers/schema';
import { APIResponseValidator, APIRequestBuilder } from '@helpers/apiValidation';
import jsonplaceholderSchemas from '@contracts/jsonplaceholder.schema.json';
/**
 * JSONPlaceholder API Tests
 * Tests GET, POST, schema validation, response codes, and nested data
 * Base URL: https://jsonplaceholder.typicode.com
 */
test.describe('JSONPlaceholder API - Comprehensive Examples', () => {
    const baseUrl = 'https://jsonplaceholder.typicode.com';
    test('GET /posts - Retrieve all posts with pagination and filtering', async ({ request }) => {
        await test.step('Test 1: GET all posts (page 1 with limit)', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data, responseTime } = await builder.getAndValidate(`${baseUrl}/posts?_page=1&_limit=10`);
            // Validate status code
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /posts');
            // Validate response is array
            expect(Array.isArray(data)).toBeTruthy();
            APIResponseValidator.validateArrayNotEmpty(data, 'posts');
            // Validate each post has required fields
            data.forEach(post => {
                validateWithSchema(jsonplaceholderSchemas.post, post);
            });
            // Validate pagination
            expect(data.length).toBeLessThanOrEqual(10);
            console.log(`✓ Pagination working - returned ${data.length} posts`);
            // Validate response time
            APIResponseValidator.validateResponseTime(responseTime, 5000);
            console.log(`✓ All ${data.length} posts validated successfully`);
        });
    });
    test('GET /posts/:id - Retrieve single post with nested validation', async ({ request }) => {
        await test.step('Test 2: GET single post by ID', async () => {
            const postId = 1;
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/posts/${postId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /posts/${postId}`);
            // Validate schema
            validateWithSchema(jsonplaceholderSchemas.post, data);
            // Validate specific fields
            APIResponseValidator.validateRequiredFields(data, ['userId', 'id', 'title', 'body']);
            APIResponseValidator.validateFieldTypes(data, {
                'userId': 'number',
                'id': 'number',
                'title': 'string',
                'body': 'string'
            });
            // Validate correct ID
            expect(data.id).toBe(postId);
            console.log(`✓ Post ID ${postId} retrieved and validated`);
        });
    });
    test('GET /posts/:id/comments - Retrieve nested comments for post', async ({ request }) => {
        await test.step('Test 3: GET comments for a specific post (nested data)', async () => {
            const postId = 1;
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/posts/${postId}/comments`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /posts/${postId}/comments`);
            // Validate array
            APIResponseValidator.validateArrayNotEmpty(data, `comments for post ${postId}`);
            // Validate schema for each comment
            data.forEach(comment => {
                validateWithSchema(jsonplaceholderSchemas.comment, comment);
                expect(comment.postId).toBe(postId);
            });
            // Validate nested structure
            APIResponseValidator.validateNestedStructure(data[0], 'email', 'string');
            console.log(`✓ All ${data.length} comments for post ${postId} validated`);
        });
    });
    test('GET /users - Retrieve users with complex nested data', async ({ request }) => {
        await test.step('Test 4: GET all users (complex nested structures)', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/users`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /users');
            // Validate array
            APIResponseValidator.validateArrayNotEmpty(data, 'users');
            // Validate schema
            data.forEach(user => {
                validateWithSchema(jsonplaceholderSchemas.user, user);
                // Validate nested address object
                expect(user.address).toBeDefined();
                expect(user.address.street).toBeDefined();
                expect(user.address.city).toBeDefined();
                // Validate nested company object
                expect(user.company).toBeDefined();
                expect(user.company.name).toBeDefined();
                expect(typeof user.company.name).toBe('string');
            });
            console.log(`✓ All ${data.length} users with nested data validated`);
        });
    });
    test('GET /users/:id - Retrieve single user and validate nested structure', async ({ request }) => {
        await test.step('Test 5: GET single user with complete nested validation', async () => {
            const userId = 1;
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/users/${userId}`);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 200, `GET /users/${userId}`);
            // Validate schema
            validateWithSchema(jsonplaceholderSchemas.user, data);
            // Validate nested address structure
            APIResponseValidator.validateNestedStructure(data, 'address.street', 'string');
            APIResponseValidator.validateNestedStructure(data, 'address.city', 'string');
            // Validate nested company structure
            APIResponseValidator.validateNestedStructure(data, 'company.name', 'string');
            APIResponseValidator.validateNestedStructure(data, 'company.catchPhrase', 'string');
            // Validate email format
            expect(data.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
            console.log(`✓ User ${userId} with all nested structures validated`);
        });
    });
    test('POST /posts - Create new post and validate response', async ({ request }) => {
        await test.step('Test 6: POST create new post', async () => {
            const builder = new APIRequestBuilder(request);
            const newPost = {
                title: 'Test Post Title',
                body: 'This is a test post body with comprehensive validation',
                userId: 1
            };
            const { response, data } = await builder.postAndValidate(`${baseUrl}/posts`, newPost);
            // Validate status (JSONPlaceholder returns 201 for POST)
            APIResponseValidator.validateStatusCode(response.status(), 201, 'POST /posts');
            // Validate response contains request data
            expect(data.title).toBe(newPost.title);
            expect(data.body).toBe(newPost.body);
            expect(data.userId).toBe(newPost.userId);
            // Validate ID was assigned
            expect(data.id).toBeDefined();
            expect(typeof data.id).toBe('number');
            console.log(`✓ New post created with ID: ${data.id}`);
        });
    });
    test('POST /posts with schema validation', async ({ request }) => {
        await test.step('Test 7: POST and validate against schema', async () => {
            const builder = new APIRequestBuilder(request);
            const newPost = {
                title: 'Schema Validation Test',
                body: 'Testing post against schema definition',
                userId: 2
            };
            const { response, data } = await builder.postAndValidate(`${baseUrl}/posts`, newPost);
            // Validate status
            APIResponseValidator.validateStatusCode(response.status(), 201, 'POST /posts');
            // Validate against schema
            validateWithSchema(jsonplaceholderSchemas.post, data);
            // Validate field types
            APIResponseValidator.validateFieldTypes(data, {
                'userId': 'number',
                'title': 'string',
                'body': 'string',
                'id': 'number'
            });
            console.log(`✓ Posted data validated against schema`);
        });
    });
    test('Error handling - GET non-existent post', async ({ request }) => {
        await test.step('Test 8: Error handling - 404 Not Found', async () => {
            const builder = new APIRequestBuilder(request);
            const { response, data } = await builder.getAndValidate(`${baseUrl}/posts/99999`);
            // JSONPlaceholder returns empty object for non-existent IDs
            expect(response.status()).toBe(200);
            expect(Object.keys(data).length).toBe(0);
            console.log(`✓ Non-existent post handled correctly`);
        });
    });
    test('Comprehensive workflow - Create post and get its comments', async ({ request }) => {
        await test.step('Test 9: Complete workflow - POST then GET', async () => {
            const builder = new APIRequestBuilder(request);
            // Step 1: Create new post
            const newPost = {
                title: 'Workflow Test Post',
                body: 'Testing complete workflow with creation and retrieval',
                userId: 1
            };
            const { data: createdPost } = await builder.postAndValidate(`${baseUrl}/posts`, newPost);
            expect(createdPost.id).toBeDefined();
            console.log(`✓ Post created with ID: ${createdPost.id}`);
            // Step 2: Get comments for existing post (using ID 1 since our mock won't have real comments)
            const { data: comments } = await builder.getAndValidate(`${baseUrl}/posts/1/comments`);
            APIResponseValidator.validateArrayNotEmpty(comments);
            // Validate each comment
            comments.forEach(comment => {
                validateWithSchema(jsonplaceholderSchemas.comment, comment);
            });
            console.log(`✓ Workflow complete - Post created and comments retrieved`);
        });
    });
    test('Performance validation - Response time check', async ({ request }) => {
        await test.step('Test 10: Performance - Response times under threshold', async () => {
            const builder = new APIRequestBuilder(request);
            // Test multiple endpoints
            const endpoints = [
                `${baseUrl}/posts?_page=1&_limit=10`,
                `${baseUrl}/users`,
                `${baseUrl}/comments?_page=1&_limit=10`
            ];
            for (const endpoint of endpoints) {
                const { responseTime } = await builder.getAndValidate(endpoint);
                APIResponseValidator.validateResponseTime(responseTime, 3000);
            }
            console.log(`✓ All endpoints responded within performance threshold`);
        });
    });
});
