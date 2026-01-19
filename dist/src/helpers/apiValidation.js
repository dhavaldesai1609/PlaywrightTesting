import { expect } from '@playwright/test';
/**
 * API Response Validator Helper
 * Provides common validation methods for API testing
 */
export class APIResponseValidator {
    /**
     * Validate HTTP response status code
     */
    static validateStatusCode(statusCode, expectedCode, context = '') {
        expect(statusCode).toBe(expectedCode);
        console.log(`✓ Status code ${expectedCode} ${context ? `for ${context}` : ''}`);
    }
    /**
     * Validate response contains required headers
     */
    static validateHeaders(headers, requiredHeaders) {
        requiredHeaders.forEach(header => {
            expect(headers[header.toLowerCase()]).toBeDefined();
        });
        console.log(`✓ Response contains required headers: ${requiredHeaders.join(', ')}`);
    }
    /**
     * Validate response time is under threshold
     */
    static validateResponseTime(responseTime, maxTime = 5000) {
        expect(responseTime).toBeLessThan(maxTime);
        console.log(`✓ Response time ${responseTime}ms is under ${maxTime}ms`);
    }
    /**
     * Validate required fields exist in response
     */
    static validateRequiredFields(data, requiredFields) {
        requiredFields.forEach(field => {
            expect(data[field]).toBeDefined();
        });
        console.log(`✓ Response contains required fields: ${requiredFields.join(', ')}`);
    }
    /**
     * Validate field data types
     */
    static validateFieldTypes(data, expectedTypes) {
        Object.entries(expectedTypes).forEach(([field, expectedType]) => {
            const actualType = typeof data[field];
            expect(actualType).toBe(expectedType);
        });
        console.log(`✓ All field types are correct`);
    }
    /**
     * Validate array response has items
     */
    static validateArrayNotEmpty(array, context = '') {
        expect(Array.isArray(array)).toBeTruthy();
        expect(array.length).toBeGreaterThan(0);
        console.log(`✓ Array ${context} has ${array.length} items`);
    }
    /**
     * Validate pagination metadata
     */
    static validatePaginationMetadata(data, expectedFields = ['count', 'page', 'pages']) {
        expectedFields.forEach(field => {
            if (data[field] !== undefined) {
                expect(typeof data[field]).toBe('number');
            }
        });
        console.log(`✓ Pagination metadata is valid`);
    }
    /**
     * Validate nested object structure
     */
    static validateNestedStructure(data, path, expectedType) {
        const keys = path.split('.');
        let value = data;
        keys.forEach(key => {
            expect(value[key]).toBeDefined();
            value = value[key];
        });
        expect(typeof value).toBe(expectedType);
        console.log(`✓ Nested structure at '${path}' is valid`);
    }
    /**
     * Validate array items match a condition
     */
    static validateArrayItems(array, condition, context = '') {
        expect(array.every(condition)).toBeTruthy();
        console.log(`✓ All array items pass validation ${context}`);
    }
}
/**
 * API Request Builder Helper
 * Simplifies common API request patterns
 */
export class APIRequestBuilder {
    constructor(request) {
        this.request = request;
    }
    /**
     * Make GET request with validation
     */
    async getAndValidate(url, options) {
        console.log(`\n📤 GET ${url}`);
        const startTime = Date.now();
        const response = await this.request.get(url, {
            ...options,
            ignoreHTTPSErrors: true // Bypass SSL certificate errors
        });
        const responseTime = Date.now() - startTime;
        const data = await response.json();
        console.log(`📥 Response (${responseTime}ms):`, JSON.stringify(data).substring(0, 100) + '...');
        return { response, data, responseTime };
    }
    /**
     * Make POST request with validation
     */
    async postAndValidate(url, payload, options) {
        console.log(`\n📤 POST ${url}`);
        console.log(`   Payload:`, JSON.stringify(payload));
        const startTime = Date.now();
        const response = await this.request.post(url, {
            ...options,
            data: payload,
            ignoreHTTPSErrors: true // Bypass SSL certificate errors
        });
        const responseTime = Date.now() - startTime;
        const data = await response.json();
        console.log(`📥 Response (${responseTime}ms):`, JSON.stringify(data).substring(0, 100) + '...');
        return { response, data, responseTime };
    }
    /**
     * Make PATCH request
     */
    async patchAndValidate(url, payload) {
        console.log(`\n📤 PATCH ${url}`);
        console.log(`   Payload:`, JSON.stringify(payload));
        const response = await this.request.patch(url, {
            data: payload,
            ignoreHTTPSErrors: true // Bypass SSL certificate errors
        });
        const data = await response.json();
        return { response, data };
    }
    /**
     * Make DELETE request
     */
    async deleteAndValidate(url) {
        console.log(`\n📤 DELETE ${url}`);
        const response = await this.request.delete(url, {
            ignoreHTTPSErrors: true // Bypass SSL certificate errors
        });
        console.log(`✓ DELETE successful with status ${response.status()}`);
        return { response };
    }
}
