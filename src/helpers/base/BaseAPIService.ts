/**
 * Base API Service - Abstract class for all API services
 * Provides common methods to eliminate duplication
 */

import { APIRequestContext } from '@playwright/test';
import { APIRequestBuilder } from '../apiValidation';

export abstract class BaseAPIService {
  protected builder: APIRequestBuilder;
  protected baseUrl: string = '';

  constructor(request: APIRequestContext) {
    this.builder = new APIRequestBuilder(request);
  }

  /**
   * Common method: GET request with validation
   */
  async get<T>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const { response, data } = await this.builder.getAndValidate(url);
    
    if (response.status() !== 200) {
      throw new Error(`GET ${endpoint} failed with status ${response.status()}`);
    }
    
    return data as T;
  }

  /**
   * Common method: POST request with validation
   */
  async post<T>(endpoint: string, payload: Record<string, any>): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const { response, data } = await this.builder.postAndValidate(url, payload);
    
    if (response.status() !== 201 && response.status() !== 200) {
      throw new Error(`POST ${endpoint} failed with status ${response.status()}`);
    }
    
    return data as T;
  }

  /**
   * Common method: PATCH request with validation
   */
  async patch<T>(endpoint: string, payload: Record<string, any>): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const { response, data } = await this.builder.patchAndValidate(url, payload);
    
    if (response.status() !== 200) {
      throw new Error(`PATCH ${endpoint} failed with status ${response.status()}`);
    }
    
    return data as T;
  }

  /**
   * Common method: DELETE request
   */
  async delete(endpoint: string): Promise<void> {
    const url = `${this.baseUrl}${endpoint}`;
    const { response } = await this.builder.deleteAndValidate(url);
    
    if (response.status() !== 200 && response.status() !== 204) {
      throw new Error(`DELETE ${endpoint} failed with status ${response.status()}`);
    }
  }

  /**
   * Common method: Handle paginated responses
   */
  protected extractPagination(response: any): {
    count?: number;
    pages?: number;
    nextUrl?: string;
    previousUrl?: string;
  } {
    return {
      count: response.count || response.total,
      pages: response.pages || response.totalPages,
      nextUrl: response.next || response.nextPage,
      previousUrl: response.previous || response.previousPage,
    };
  }

  /**
   * Common method: Filter array by property
   */
  protected filterBy<T>(items: T[], property: keyof T, value: any): T[] {
    return items.filter((item) => item[property] === value);
  }

  /**
   * Common method: Map nested property
   */
  protected mapProperty<T, R>(items: T[], property: keyof T): R[] {
    return items.map((item) => item[property] as unknown as R);
  }

  /**
   * Common method: Validate array not empty
   */
  protected validateNotEmpty<T>(array: T[], context: string): void {
    if (!Array.isArray(array) || array.length === 0) {
      throw new Error(`${context} array is empty or invalid`);
    }
  }

  /**
   * Common method: Validate required fields
   */
  protected validateRequiredFields(obj: Record<string, any>, fields: string[]): void {
    const missing = fields.filter((field) => obj[field] === undefined || obj[field] === null);
    
    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }
  }
}
