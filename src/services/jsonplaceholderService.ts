import { APIRequestContext } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '../helpers/apiValidation';
import jsonplaceholderSchemas from '@contracts/jsonplaceholder.schema.json';
import { validateWithSchema } from '../helpers/schema';

/**
 * JSONPlaceholder API Service
 * Provides reusable methods for JSONPlaceholder API endpoints
 */
export class JSONPlaceholderService {
  private builder: APIRequestBuilder;
  private baseUrl = 'https://jsonplaceholder.typicode.com';

  constructor(request: APIRequestContext) {
    this.builder = new APIRequestBuilder(request);
  }

  /**
   * Get all posts with pagination
   */
  async getAllPosts(page: number = 1, limit: number = 10) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/posts?_page=${page}&_limit=${limit}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /posts');
    APIResponseValidator.validateArrayNotEmpty(data, 'posts');

    data.forEach((post: any) => {
      validateWithSchema(jsonplaceholderSchemas.post, post);
    });

    return { data, count: data.length };
  }

  /**
   * Get single post by ID
   */
  async getPostById(postId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/posts/${postId}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /posts/${postId}`);
    validateWithSchema(jsonplaceholderSchemas.post, data);

    return data;
  }

  /**
   * Get comments for a specific post
   */
  async getPostComments(postId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/posts/${postId}/comments`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /posts/${postId}/comments`);
    APIResponseValidator.validateArrayNotEmpty(data, `comments for post ${postId}`);

    data.forEach((comment: any) => {
      validateWithSchema(jsonplaceholderSchemas.comment, comment);
    });

    return data;
  }

  /**
   * Get all users with nested data
   */
  async getAllUsers() {
    const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/users`);

    APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /users');
    APIResponseValidator.validateArrayNotEmpty(data, 'users');

    data.forEach((user: any) => {
      validateWithSchema(jsonplaceholderSchemas.user, user);
    });

    return data;
  }

  /**
   * Get single user by ID
   */
  async getUserById(userId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/users/${userId}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /users/${userId}`);
    validateWithSchema(jsonplaceholderSchemas.user, data);

    return data;
  }

  /**
   * Create new post
   */
  async createPost(title: string, body: string, userId: number) {
    const payload = { title, body, userId };

    const { response, data } = await this.builder.postAndValidate(
      `${this.baseUrl}/posts`,
      payload
    );

    APIResponseValidator.validateStatusCode(response.status(), 201, 'POST /posts');
    validateWithSchema(jsonplaceholderSchemas.post, data);

    return data;
  }

  /**
   * Verify user has required fields
   */
  async validateUserStructure(user: any) {
    APIResponseValidator.validateRequiredFields(user, ['id', 'name', 'username', 'email']);
    APIResponseValidator.validateNestedStructure(user, 'address.street', 'string');
    APIResponseValidator.validateNestedStructure(user, 'company.name', 'string');
  }
}
