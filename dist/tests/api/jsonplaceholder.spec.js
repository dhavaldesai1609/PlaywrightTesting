import { test, expect } from '@playwright/test';
import { JSONPlaceholderService } from '@services/jsonplaceholderService';
/**
 * JSONPlaceholder API Tests - Service-Based Pattern
 * Uses JSONPlaceholderService for reusable methods
 * Organized in systematic steps like UI tests
 */
test.describe('JSONPlaceholder API - Service Pattern', () => {
    let service;
    test.beforeAll(async ({ playwright }) => {
        const context = await playwright.request.newContext();
        service = new JSONPlaceholderService(context);
    });
    test('Step 1: GET /posts - Retrieve all posts with pagination', async () => {
        await test.step('Fetch posts with pagination', async () => {
            const { data, count } = await service.getAllPosts(1, 10);
            expect(count).toBe(10);
            expect(data[0]).toHaveProperty('id');
            console.log(`✓ Retrieved ${count} posts`);
        });
        await test.step('Validate posts have required fields', async () => {
            const { data } = await service.getAllPosts(1, 5);
            expect(data.length).toBeGreaterThan(0);
            data.forEach((post) => {
                expect(post.id).toBeDefined();
                expect(post.title).toBeDefined();
            });
            console.log(`✓ All posts validated`);
        });
    });
    test('Step 2: GET /posts/:id - Retrieve single post', async () => {
        await test.step('Fetch post with valid ID', async () => {
            const post = await service.getPostById(1);
            expect(post.id).toBe(1);
            console.log(`✓ Post ID 1 retrieved`);
        });
        await test.step('Validate post has required fields', async () => {
            const post = await service.getPostById(2);
            expect(post.title).toBeTruthy();
            expect(post.body).toBeTruthy();
            expect(post.userId).toBeDefined();
            console.log(`✓ Post structure validated`);
        });
    });
    test('Step 3: GET /posts/:id/comments - Retrieve nested comments', async () => {
        await test.step('Fetch comments for a post', async () => {
            const comments = await service.getPostComments(1);
            expect(comments.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${comments.length} comments`);
        });
        await test.step('Validate comment structure and relationship', async () => {
            const comments = await service.getPostComments(2);
            comments.forEach((comment) => {
                expect(comment.postId).toBeDefined();
                expect(comment.id).toBeDefined();
                expect(comment.body).toBeDefined();
                expect(comment.email).toBeDefined();
            });
            console.log(`✓ All comments validated`);
        });
    });
    test('Step 4: GET /users - Retrieve users with complex nested data', async () => {
        await test.step('Fetch all users', async () => {
            const users = await service.getAllUsers();
            expect(users.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${users.length} users`);
        });
        await test.step('Validate nested address and company structures', async () => {
            const users = await service.getAllUsers();
            for (const user of users) {
                expect(user.address).toBeDefined();
                expect(user.address.street).toBeTruthy();
                expect(user.company).toBeDefined();
                expect(user.company.name).toBeTruthy();
            }
            console.log(`✓ All users validated with nested structures`);
        });
    });
    test('Step 5: GET /users/:id - Retrieve single user with nested data', async () => {
        await test.step('Fetch user with valid ID', async () => {
            const user = await service.getUserById(1);
            expect(user.id).toBe(1);
            console.log(`✓ User ID 1 retrieved`);
        });
        await test.step('Validate nested address and company objects', async () => {
            const user = await service.getUserById(2);
            expect(user.address).toBeDefined();
            expect(user.company).toBeDefined();
            expect(user.address.street).toBeTruthy();
            expect(user.address.city).toBeTruthy();
            expect(user.company.name).toBeTruthy();
            expect(user.company.catchPhrase).toBeTruthy();
            console.log(`✓ Nested structures validated`);
        });
        await test.step('Validate email format', async () => {
            const user = await service.getUserById(3);
            expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
            console.log(`✓ Email format validated`);
        });
    });
    test('Step 6: POST /posts - Create new post with validation', async () => {
        await test.step('Create post with POST request', async () => {
            const newPost = await service.createPost('Test Title', 'Test Body', 1);
            expect(newPost).toHaveProperty('id');
            expect(newPost.title).toBe('Test Title');
            expect(newPost.body).toBe('Test Body');
            console.log(`✓ Post created with ID: ${newPost.id}`);
        });
        await test.step('Verify created post has correct data', async () => {
            const post = await service.createPost('Another Title', 'Another Body', 2);
            expect(post.userId).toBe(2);
            expect(post.title).toBeTruthy();
            expect(post.body).toBeTruthy();
            expect(typeof post.id).toBe('number');
            console.log(`✓ Post structure and data validated`);
        });
    });
    test('Step 7: Workflow - User posts and comments interaction', async () => {
        await test.step('Get specific user', async () => {
            const user = await service.getUserById(1);
            expect(user.email).toBeTruthy();
            console.log(`✓ User 1 retrieved: ${user.name}`);
        });
        await test.step('Get posts and filter by user', async () => {
            const { data: allPosts } = await service.getAllPosts(1, 100);
            const userPosts = allPosts.filter((p) => p.userId === 1);
            expect(userPosts.length).toBeGreaterThan(0);
            console.log(`✓ Found ${userPosts.length} posts for user 1`);
        });
        await test.step('Get comments on specific post', async () => {
            const comments = await service.getPostComments(1);
            expect(comments.length).toBeGreaterThan(0);
            expect(comments[0].postId).toBe(1);
            console.log(`✓ Retrieved ${comments.length} comments`);
        });
        await test.step('Validate complete relationship chain', async () => {
            const user = await service.getUserById(1);
            const { data: userPosts } = await service.getAllPosts(1, 100);
            const filteredPosts = userPosts.filter((p) => p.userId === user.id);
            expect(filteredPosts.length).toBeGreaterThan(0);
            console.log(`✓ Relationship chain validated`);
        });
    });
    test('Step 8: Create post and retrieve relationship', async () => {
        await test.step('Create new post', async () => {
            const newPost = await service.createPost('Workflow Post', 'Created in workflow test', 1);
            expect(newPost.userId).toBe(1);
            console.log(`✓ Post created with ID: ${newPost.id}`);
        });
        await test.step('Retrieve post and validate user relationship', async () => {
            const post = await service.getPostById(1);
            const user = await service.getUserById(post.userId);
            expect(user.id).toBe(post.userId);
            console.log(`✓ Post-user relationship validated`);
        });
        await test.step('Get comments on retrieved post', async () => {
            const comments = await service.getPostComments(1);
            expect(comments.length).toBeGreaterThan(0);
            console.log(`✓ Comments retrieved for post`);
        });
    });
    test('Step 9: Validate all data structures and schemas', async () => {
        await test.step('Validate post structure', async () => {
            const { data } = await service.getAllPosts(1, 5);
            expect(data.length).toBeGreaterThan(0);
            data.forEach((post) => {
                expect(post.userId).toBeDefined();
                expect(post.id).toBeDefined();
                expect(post.title).toBeDefined();
                expect(post.body).toBeDefined();
            });
            console.log(`✓ Post structures validated`);
        });
        await test.step('Validate user structure', async () => {
            const users = await service.getAllUsers();
            expect(users.length).toBeGreaterThan(0);
            users.forEach((user) => {
                expect(user.id).toBeDefined();
                expect(user.name).toBeDefined();
                expect(user.email).toBeDefined();
                expect(user.address).toBeDefined();
                expect(user.company).toBeDefined();
            });
            console.log(`✓ User structures validated`);
        });
        await test.step('Validate comment structure', async () => {
            const comments = await service.getPostComments(1);
            comments.forEach((comment) => {
                expect(comment.postId).toBeDefined();
                expect(comment.id).toBeDefined();
                expect(comment.name).toBeDefined();
                expect(comment.email).toBeDefined();
                expect(comment.body).toBeDefined();
            });
            console.log(`✓ Comment structures validated`);
        });
    });
    test('Step 10: Comprehensive end-to-end workflow', async () => {
        await test.step('1. Fetch user', async () => {
            const user = await service.getUserById(1);
            expect(user.name).toBeTruthy();
            console.log(`✓ Step 1: User fetched - ${user.name}`);
        });
        await test.step('2. Create post for user', async () => {
            const newPost = await service.createPost('E2E Test Post', 'End-to-end workflow test', 1);
            expect(newPost.userId).toBe(1);
            console.log(`✓ Step 2: Post created with ID ${newPost.id}`);
        });
        await test.step('3. Retrieve all posts for user', async () => {
            const { data: allPosts } = await service.getAllPosts(1, 100);
            const userPosts = allPosts.filter((p) => p.userId === 1);
            expect(userPosts.length).toBeGreaterThan(0);
            console.log(`✓ Step 3: Retrieved ${userPosts.length} posts for user`);
        });
        await test.step('4. Get comments on first post', async () => {
            const comments = await service.getPostComments(1);
            expect(comments.length).toBeGreaterThan(0);
            console.log(`✓ Step 4: Retrieved ${comments.length} comments`);
        });
        await test.step('5. Validate all data relationships', async () => {
            const user = await service.getUserById(1);
            const post = await service.getPostById(1);
            const comments = await service.getPostComments(post.id);
            expect(post.userId).toBe(user.id);
            expect(comments[0].postId).toBe(post.id);
            console.log(`✓ Step 5: All relationships validated`);
        });
        console.log(`✓ Complete E2E workflow validated successfully`);
    });
});
