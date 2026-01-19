import { APIRequestContext, expect } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '../helpers/apiValidation';

/**
 * OpenTrivia API Service
 * Provides reusable methods for OpenTrivia API endpoints
 */
export class OpenTriviaService {
  private builder: APIRequestBuilder;
  private baseUrl = 'https://opentdb.com/api.php';

  constructor(request: APIRequestContext) {
    this.builder = new APIRequestBuilder(request);
  }

  /**
   * Get trivia questions with optional filters
   */
  async getTrivia(options: {
    amount?: number;
    category?: number;
    difficulty?: 'easy' | 'medium' | 'hard';
    type?: 'multiple' | 'boolean';
  } = {}) {
    const params = new URLSearchParams();

    if (options.amount) params.append('amount', options.amount.toString());
    if (options.category) params.append('category', options.category.toString());
    if (options.difficulty) params.append('difficulty', options.difficulty);
    if (options.type) params.append('type', options.type);

    const queryString = params.toString();
    const url = queryString ? `${this.baseUrl}?${queryString}` : this.baseUrl;

    const { response, data } = await this.builder.getAndValidate(url);

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.response_code).toBe(0);

    APIResponseValidator.validateArrayNotEmpty(data.results, 'trivia questions');

    return data.results;
  }

  /**
   * Get questions by amount
   */
  async getQuestionsByAmount(amount: number) {
    return this.getTrivia({ amount });
  }

  /**
   * Get questions by category
   */
  async getQuestionsByCategory(categoryId: number, amount: number = 10) {
    return this.getTrivia({ category: categoryId, amount });
  }

  /**
   * Get questions by difficulty
   */
  async getQuestionsByDifficulty(difficulty: 'easy' | 'medium' | 'hard', amount: number = 10) {
    return this.getTrivia({ difficulty, amount });
  }

  /**
   * Get questions by type
   */
  async getQuestionsByType(type: 'multiple' | 'boolean', amount: number = 10) {
    return this.getTrivia({ type, amount });
  }

  /**
   * Get questions with multiple filters
   */
  async getFilteredQuestions(
    category: number,
    difficulty: 'easy' | 'medium' | 'hard',
    type: 'multiple' | 'boolean',
    amount: number = 10
  ) {
    return this.getTrivia({ amount, category, difficulty, type });
  }

  /**
   * Validate question structure
   */
  validateQuestionStructure(question: any) {
    APIResponseValidator.validateRequiredFields(question, [
      'category',
      'type',
      'difficulty',
      'question',
      'correct_answer'
    ]);

    // Validate answer array
    APIResponseValidator.validateArrayNotEmpty(question.incorrect_answers, 'incorrect answers');

    // Validate no duplicate answers
    const allAnswers = [question.correct_answer, ...question.incorrect_answers];
    const uniqueAnswers = new Set(allAnswers);
    expect(uniqueAnswers.size).toBe(allAnswers.length);
  }

  /**
   * Validate all questions have expected difficulty
   */
  validateDifficulty(questions: any[], expectedDifficulty: string) {
    questions.forEach((question: any) => {
      expect(question.difficulty.toLowerCase()).toBe(expectedDifficulty.toLowerCase());
    });
  }

  /**
   * Validate all questions have expected type
   */
  validateType(questions: any[], expectedType: string) {
    questions.forEach((question: any) => {
      expect(question.type.toLowerCase()).toBe(expectedType.toLowerCase());
    });
  }
}
