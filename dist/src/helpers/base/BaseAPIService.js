/**
 * Base API Service - Abstract class for all API services
 * Provides common methods to eliminate duplication
 */
import { APIRequestBuilder } from '../apiValidation';
export class BaseAPIService {
    constructor(request) {
        this.baseUrl = '';
        this.builder = new APIRequestBuilder(request);
    }
    /**
     * Common method: GET request with validation
     */
    async get(endpoint) {
        const url = `${this.baseUrl}${endpoint}`;
        const { response, data } = await this.builder.getAndValidate(url);
        if (response.status() !== 200) {
            throw new Error(`GET ${endpoint} failed with status ${response.status()}`);
        }
        return data;
    }
    /**
     * Common method: POST request with validation
     */
    async post(endpoint, payload) {
        const url = `${this.baseUrl}${endpoint}`;
        const { response, data } = await this.builder.postAndValidate(url, payload);
        if (response.status() !== 201 && response.status() !== 200) {
            throw new Error(`POST ${endpoint} failed with status ${response.status()}`);
        }
        return data;
    }
    /**
     * Common method: PATCH request with validation
     */
    async patch(endpoint, payload) {
        const url = `${this.baseUrl}${endpoint}`;
        const { response, data } = await this.builder.patchAndValidate(url, payload);
        if (response.status() !== 200) {
            throw new Error(`PATCH ${endpoint} failed with status ${response.status()}`);
        }
        return data;
    }
    /**
     * Common method: DELETE request
     */
    async delete(endpoint) {
        const url = `${this.baseUrl}${endpoint}`;
        const { response } = await this.builder.deleteAndValidate(url);
        if (response.status() !== 200 && response.status() !== 204) {
            throw new Error(`DELETE ${endpoint} failed with status ${response.status()}`);
        }
    }
    /**
     * Common method: Handle paginated responses
     */
    extractPagination(response) {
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
    filterBy(items, property, value) {
        return items.filter((item) => item[property] === value);
    }
    /**
     * Common method: Map nested property
     */
    mapProperty(items, property) {
        return items.map((item) => item[property]);
    }
    /**
     * Common method: Validate array not empty
     */
    validateNotEmpty(array, context) {
        if (!Array.isArray(array) || array.length === 0) {
            throw new Error(`${context} array is empty or invalid`);
        }
    }
    /**
     * Common method: Validate required fields
     */
    validateRequiredFields(obj, fields) {
        const missing = fields.filter((field) => obj[field] === undefined || obj[field] === null);
        if (missing.length > 0) {
            throw new Error(`Missing required fields: ${missing.join(', ')}`);
        }
    }
}
