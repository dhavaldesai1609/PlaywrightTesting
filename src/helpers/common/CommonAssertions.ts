/**
 * Common Assertions - Reusable assertion methods
 * Reduces duplication across test files
 */

import { expect } from '@playwright/test';

export class CommonAssertions {
  /**
   * Assert array has expected count
   */
  static assertArrayCount<T>(array: T[], expectedCount: number, context: string = ''): void {
    expect(array).toHaveLength(expectedCount);
    console.log(`✓ ${context} has ${expectedCount} items`);
  }

  /**
   * Assert array is not empty
   */
  static assertArrayNotEmpty<T>(array: T[], context: string = ''): void {
    expect(Array.isArray(array)).toBeTruthy();
    expect(array.length).toBeGreaterThan(0);
    console.log(`✓ ${context} array has ${array.length} items`);
  }

  /**
   * Assert object has required properties
   */
  static assertHasProperties(obj: Record<string, any>, properties: string[], context: string = ''): void {
    properties.forEach((prop) => {
      expect(obj).toHaveProperty(prop);
    });
    console.log(`✓ ${context} has all required properties: ${properties.join(', ')}`);
  }

  /**
   * Assert object property matches type
   */
  static assertPropertyType(
    obj: Record<string, any>,
    property: string,
    expectedType: string,
    context: string = ''
  ): void {
    const actualType = typeof obj[property];
    expect(actualType).toBe(expectedType);
    console.log(`✓ ${context}.${property} is type ${expectedType}`);
  }

  /**
   * Assert all items in array match condition
   */
  static assertAllMatch<T>(
    items: T[],
    condition: (item: T) => boolean,
    context: string = ''
  ): void {
    expect(items.every(condition)).toBeTruthy();
    console.log(`✓ All items in ${context} match condition`);
  }

  /**
   * Assert string contains substring
   */
  static assertContains(text: string, substring: string, context: string = ''): void {
    expect(text).toContain(substring);
    console.log(`✓ ${context} contains "${substring}"`);
  }

  /**
   * Assert value is within range
   */
  static assertInRange(value: number, min: number, max: number, context: string = ''): void {
    expect(value).toBeGreaterThanOrEqual(min);
    expect(value).toBeLessThanOrEqual(max);
    console.log(`✓ ${context} (${value}) is between ${min} and ${max}`);
  }

  /**
   * Assert nested property exists and has value
   */
  static assertNestedProperty(
    obj: Record<string, any>,
    path: string,
    expectedValue?: any,
    context: string = ''
  ): void {
    const keys = path.split('.');
    let current = obj;

    for (const key of keys) {
      expect(current).toHaveProperty(key);
      current = current[key];
    }

    if (expectedValue !== undefined) {
      expect(current).toBe(expectedValue);
    }

    console.log(`✓ ${context} nested property ${path} exists`);
  }

  /**
   * Assert no duplicates in array
   */
  static assertNoDuplicates<T extends { toString(): string }>(items: T[], selector?: (item: T) => string, context: string = ''): void {
    const values = selector ? items.map(selector) : items.map((item: any) => String(item));
    const unique = new Set(values);
    
    expect(unique.size).toBe(values.length);
    console.log(`✓ ${context} has no duplicates`);
  }

  /**
   * Assert date is recent (within last N minutes)
   */
  static assertRecentDate(dateString: string, minutesAgo: number = 5, context: string = ''): void {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = (now.getTime() - date.getTime()) / (1000 * 60);

    expect(diffMinutes).toBeLessThan(minutesAgo);
    console.log(`✓ ${context} date is recent (${Math.round(diffMinutes)} minutes ago)`);
  }

  /**
   * Assert response time is acceptable
   */
  static assertResponseTime(responseTime: number, maxTime: number = 5000, context: string = ''): void {
    expect(responseTime).toBeLessThan(maxTime);
    console.log(`✓ ${context} response time ${responseTime}ms is under ${maxTime}ms`);
  }

  /**
   * Assert no null or undefined values in object
   */
  static assertNoNullValues(obj: Record<string, any>, context: string = ''): void {
    const nullKeys = Object.keys(obj).filter((key) => obj[key] === null || obj[key] === undefined);
    
    expect(nullKeys.length).toBe(0);
    console.log(`✓ ${context} has no null or undefined values`);
  }

  /**
   * Assert items are sorted correctly
   */
  static assertSorted<T>(
    items: T[],
    selector: (item: T) => string | number,
    order: 'asc' | 'desc' = 'asc',
    context: string = ''
  ): void {
    const values = items.map(selector);
    const isSorted =
      order === 'asc'
        ? values.every((val, i) => i === 0 || values[i - 1] <= val)
        : values.every((val, i) => i === 0 || values[i - 1] >= val);

    expect(isSorted).toBeTruthy();
    console.log(`✓ ${context} is sorted in ${order} order`);
  }
}
