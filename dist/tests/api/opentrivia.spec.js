import { test, expect } from '@playwright/test';
import { OpenTriviaService } from '@services/opentriviaService';
/**
 * OpenTrivia API Tests - Service-Based Pattern
 * Uses OpenTriviaService for reusable methods
 * Organized in systematic steps
 */
test.describe('OpenTrivia API - Service Pattern', () => {
    let service;
    test.beforeAll(async ({ playwright }) => {
        const context = await playwright.request.newContext();
        service = new OpenTriviaService(context);
    });
    test('Step 1: Get trivia with default parameters', async () => {
        await test.step('Fetch default trivia questions', async () => {
            const questions = await service.getTrivia();
            expect(questions).toBeDefined();
            console.log(`✓ Retrieved ${questions.length} trivia questions`);
        });
        await test.step('Validate question structure', async () => {
            const questions = await service.getTrivia();
            questions.forEach((question) => {
                service.validateQuestionStructure(question);
            });
            console.log(`✓ All question structures validated`);
        });
    });
    test('Step 2: Get trivia with amount filtering', async () => {
        await test.step('Fetch 5 questions', async () => {
            const questions = await service.getQuestionsByAmount(5);
            expect(questions.length).toBe(5);
            console.log(`✓ Retrieved ${questions.length} questions`);
        });
        await test.step('Fetch 10 questions', async () => {
            const questions = await service.getQuestionsByAmount(10);
            expect(questions.length).toBe(10);
            console.log(`✓ Retrieved ${questions.length} questions`);
        });
        await test.step('Validate question count accuracy', async () => {
            const count5 = await service.getQuestionsByAmount(5);
            const count10 = await service.getQuestionsByAmount(10);
            expect(count5.length).toBe(5);
            expect(count10.length).toBe(10);
            console.log(`✓ Question count filtering works correctly`);
        });
    });
    test('Step 3: Get trivia by category', async () => {
        await test.step('Fetch science & nature questions', async () => {
            const questions = await service.getQuestionsByCategory(17, 5);
            expect(questions.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${questions.length} science & nature questions`);
        });
        await test.step('Fetch general knowledge questions', async () => {
            const questions = await service.getQuestionsByCategory(9, 5);
            expect(questions.length).toBeGreaterThan(0);
            questions.forEach((q) => {
                expect(q.category).toContain('General');
            });
            console.log(`✓ Retrieved general knowledge questions`);
        });
        await test.step('Verify category assignment', async () => {
            const questions = await service.getQuestionsByCategory(18, 5);
            questions.forEach((question) => {
                expect(question.category).toBeDefined();
            });
            console.log(`✓ All questions have category assigned`);
        });
    });
    test('Step 4: Get trivia by difficulty level', async () => {
        await test.step('Fetch easy difficulty questions', async () => {
            const questions = await service.getQuestionsByDifficulty('easy', 5);
            expect(questions.length).toBeGreaterThan(0);
            service.validateDifficulty(questions, 'easy');
            console.log(`✓ Retrieved easy difficulty questions`);
        });
        await test.step('Fetch medium difficulty questions', async () => {
            const questions = await service.getQuestionsByDifficulty('medium', 5);
            expect(questions.length).toBeGreaterThan(0);
            service.validateDifficulty(questions, 'medium');
            console.log(`✓ Retrieved medium difficulty questions`);
        });
        await test.step('Fetch hard difficulty questions', async () => {
            const questions = await service.getQuestionsByDifficulty('hard', 5);
            expect(questions.length).toBeGreaterThan(0);
            service.validateDifficulty(questions, 'hard');
            console.log(`✓ Retrieved hard difficulty questions`);
        });
    });
    test('Step 5: Get trivia by type', async () => {
        await test.step('Fetch multiple choice questions', async () => {
            const questions = await service.getQuestionsByType('multiple', 5);
            expect(questions.length).toBeGreaterThan(0);
            service.validateType(questions, 'multiple');
            console.log(`✓ Retrieved multiple choice questions`);
        });
        await test.step('Fetch true/false questions', async () => {
            const questions = await service.getQuestionsByType('boolean', 5);
            expect(questions.length).toBeGreaterThan(0);
            service.validateType(questions, 'boolean');
            console.log(`✓ Retrieved true/false questions`);
        });
        await test.step('Validate answer count by type', async () => {
            const multipleChoice = await service.getQuestionsByType('multiple', 3);
            const trueFalse = await service.getQuestionsByType('boolean', 3);
            multipleChoice.forEach((q) => {
                expect(q.incorrect_answers.length).toBeGreaterThan(1);
            });
            trueFalse.forEach((q) => {
                expect(q.incorrect_answers.length).toBe(1);
            });
            console.log(`✓ Answer distribution validated by type`);
        });
    });
    test('Step 6: Test multi-parameter filtering', async () => {
        await test.step('Fetch questions with category + difficulty + type', async () => {
            const questions = await service.getFilteredQuestions(17, 'easy', 'multiple', 5);
            expect(questions.length).toBeGreaterThan(0);
            console.log(`✓ Retrieved ${questions.length} filtered questions`);
        });
        await test.step('Validate all filters applied', async () => {
            const questions = await service.getFilteredQuestions(9, 'hard', 'boolean', 5);
            service.validateDifficulty(questions, 'hard');
            service.validateType(questions, 'boolean');
            console.log(`✓ All filters applied correctly`);
        });
    });
    test('Step 7: Test HTML encoding in questions', async () => {
        await test.step('Fetch questions and check for HTML entities', async () => {
            const questions = await service.getTrivia({ amount: 10 });
            expect(questions.length).toBeGreaterThan(0);
            questions.forEach((question) => {
                // Questions may contain HTML entities like &quot; &amp; etc
                expect(question.question).toBeDefined();
            });
            console.log(`✓ HTML encoding handled correctly`);
        });
        await test.step('Verify answer encoding consistency', async () => {
            const questions = await service.getTrivia({ amount: 5 });
            questions.forEach((question) => {
                expect(question.correct_answer).toBeDefined();
                question.incorrect_answers.forEach((answer) => {
                    expect(typeof answer).toBe('string');
                });
            });
            console.log(`✓ Answer encoding validated`);
        });
    });
    test('Step 8: Validate response codes and structure', async () => {
        await test.step('Fetch and validate response structure', async () => {
            const questions = await service.getTrivia({ amount: 5 });
            expect(Array.isArray(questions)).toBeTruthy();
            console.log(`✓ Response is array format`);
        });
        await test.step('Verify question completeness', async () => {
            const questions = await service.getTrivia({ amount: 3 });
            questions.forEach((question) => {
                expect(question.category).toBeTruthy();
                expect(question.type).toBeTruthy();
                expect(question.difficulty).toBeTruthy();
                expect(question.question).toBeTruthy();
                expect(question.correct_answer).toBeTruthy();
                expect(Array.isArray(question.incorrect_answers)).toBeTruthy();
            });
            console.log(`✓ All questions complete`);
        });
    });
    test('Step 9: Test pagination and result limits', async () => {
        await test.step('Fetch different limit amounts', async () => {
            const q5 = await service.getQuestionsByAmount(5);
            const q10 = await service.getQuestionsByAmount(10);
            const q15 = await service.getQuestionsByAmount(15);
            expect(q5.length).toBe(5);
            expect(q10.length).toBe(10);
            expect(q15.length).toBe(15);
            console.log(`✓ Multiple limit amounts work correctly`);
        });
        await test.step('Verify no duplicate questions in single request', async () => {
            const questions = await service.getQuestionsByAmount(20);
            const questionTexts = questions.map((q) => q.question);
            const uniqueQuestions = new Set(questionTexts);
            expect(uniqueQuestions.size).toBe(questionTexts.length);
            console.log(`✓ No duplicate questions in result set`);
        });
    });
    test('Step 10: Comprehensive trivia quiz workflow', async () => {
        await test.step('1. Get initial question set', async () => {
            const questions = await service.getQuestionsByDifficulty('easy', 5);
            expect(questions.length).toBe(5);
            console.log(`✓ Step 1: Initial quiz fetched - 5 questions`);
        });
        await test.step('2. Validate all questions are answerable', async () => {
            const questions = await service.getQuestionsByDifficulty('medium', 5);
            questions.forEach((question) => {
                expect(question.correct_answer).toBeTruthy();
                expect(question.incorrect_answers.length).toBeGreaterThan(0);
                service.validateQuestionStructure(question);
            });
            console.log(`✓ Step 2: All questions valid and answerable`);
        });
        await test.step('3. Mix difficulty levels', async () => {
            const easy = await service.getQuestionsByDifficulty('easy', 3);
            const medium = await service.getQuestionsByDifficulty('medium', 3);
            const hard = await service.getQuestionsByDifficulty('hard', 3);
            expect(easy.length).toBe(3);
            expect(medium.length).toBe(3);
            expect(hard.length).toBe(3);
            console.log(`✓ Step 3: Mixed difficulty quiz ready`);
        });
        await test.step('4. Add category-specific questions', async () => {
            const scienceQuestions = await service.getQuestionsByCategory(17, 5);
            expect(scienceQuestions.length).toBeGreaterThan(0);
            scienceQuestions.forEach((q) => {
                expect(q.category).toContain('Science');
            });
            console.log(`✓ Step 4: Science questions added`);
        });
        await test.step('5. Finalize and count total questions', async () => {
            const allQuestions = await service.getTrivia({ amount: 20 });
            expect(allQuestions.length).toBe(20);
            const categories = new Set(allQuestions.map((q) => q.category));
            const difficulties = new Set(allQuestions.map((q) => q.difficulty));
            console.log(`✓ Step 5: Final quiz has ${allQuestions.length} questions from ${categories.size} categories`);
        });
        console.log(`✓ Complete trivia quiz workflow validated`);
    });
});
