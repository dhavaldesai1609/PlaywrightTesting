/**
 * Test Data Factory - Generate reusable test data
 * Eliminates hard-coded test data duplication
 */
export class TestDataFactory {
    /**
     * Generate user data
     */
    static generateUser(overrides) {
        const user = {
            id: Math.floor(Math.random() * 1000),
            name: 'Test User',
            email: 'testuser@example.com',
            username: 'testuser',
            phone: '123-456-7890',
            website: 'https://example.com',
            address: {
                street: '123 Test St',
                city: 'Test City',
                zipcode: '12345',
                geo: {
                    lat: '40.7128',
                    lng: '-74.0060',
                },
            },
            company: {
                name: 'Test Company',
                catchPhrase: 'Test Phrase',
                bs: 'test business',
            },
        };
        return { ...user, ...overrides };
    }
    /**
     * Generate post data
     */
    static generatePost(overrides) {
        const post = {
            userId: Math.floor(Math.random() * 10) + 1,
            id: Math.floor(Math.random() * 100),
            title: `Test Post Title ${Math.random()}`,
            body: `This is a test post body with random content. Generated at ${new Date().toISOString()}`,
        };
        return { ...post, ...overrides };
    }
    /**
     * Generate comment data
     */
    static generateComment(overrides) {
        const comment = {
            postId: Math.floor(Math.random() * 100) + 1,
            id: Math.floor(Math.random() * 500),
            name: 'Test Comment',
            email: 'commenter@example.com',
            body: `This is a test comment. Generated at ${new Date().toISOString()}`,
        };
        return { ...comment, ...overrides };
    }
    /**
     * Generate API request payload
     */
    static generateAPIPayload(type = 'post', overrides) {
        switch (type) {
            case 'user':
                return this.generateUser(overrides);
            case 'comment':
                return this.generateComment(overrides);
            case 'post':
            default:
                return this.generatePost(overrides);
        }
    }
    /**
     * Generate array of test data
     */
    static generateArray(generator, count = 5, overrides) {
        return Array.from({ length: count }, (_, index) => {
            const override = overrides?.[index] || {};
            return { ...generator(), ...override };
        });
    }
    /**
     * Generate pagination params
     */
    static generatePaginationParams(page = 1, limit = 10) {
        return {
            page,
            limit,
            offset: (page - 1) * limit,
        };
    }
    /**
     * Generate filter params
     */
    static generateFilterParams(filters) {
        return Object.entries(filters)
            .filter(([, value]) => value !== null && value !== undefined)
            .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});
    }
    /**
     * Generate mock response
     */
    static generateMockResponse(data, statusCode = 200) {
        return {
            status: statusCode,
            statusText: this.getStatusText(statusCode),
            data,
            timestamp: new Date().toISOString(),
        };
    }
    /**
     * Get HTTP status text
     */
    static getStatusText(code) {
        const statusMap = {
            200: 'OK',
            201: 'Created',
            204: 'No Content',
            400: 'Bad Request',
            401: 'Unauthorized',
            403: 'Forbidden',
            404: 'Not Found',
            500: 'Internal Server Error',
        };
        return statusMap[code] || 'Unknown';
    }
    /**
     * Generate random string
     */
    static randomString(length = 10) {
        return Math.random().toString(36).substring(2, 2 + length);
    }
    /**
     * Generate random number
     */
    static randomNumber(min = 0, max = 1000) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    /**
     * Generate random email
     */
    static randomEmail() {
        return `test${this.randomString(8)}@example.com`;
    }
    /**
     * Generate random UUID
     */
    static randomUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
        });
    }
    /**
     * Generate date in past
     */
    static generatePastDate(daysAgo = 7) {
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        return date.toISOString();
    }
    /**
     * Generate date in future
     */
    static generateFutureDate(daysFromNow = 7) {
        const date = new Date();
        date.setDate(date.getDate() + daysFromNow);
        return date.toISOString();
    }
}
