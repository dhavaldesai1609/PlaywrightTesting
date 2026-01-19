import { test, expect } from '@playwright/test';
test.describe('Docs smoke', () => {
    test('has title', async ({ page, baseURL }) => {
        await page.goto(baseURL);
        await page.getByRole('link', { name: 'Docs' }).first().click();
        await expect(page).toHaveTitle(/Playwright/i);
    });
});
