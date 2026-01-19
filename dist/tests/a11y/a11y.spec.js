import { test, expect } from '@playwright/test';
import { runA11y } from '@helpers/a11y';
test('home has no serious a11y violations', async ({ page, baseURL }) => {
    await page.goto(baseURL);
    const results = await runA11y(page);
    const serious = results.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
    expect(serious).toEqual([]);
});
