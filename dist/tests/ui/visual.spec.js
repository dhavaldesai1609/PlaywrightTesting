import { test, expect } from '@playwright/test';
test('homepage visual', async ({ page, baseURL }) => {
    await page.goto(baseURL);
    expect(await page.screenshot()).toMatchSnapshot('home.png', { maxDiffPixels: 150 });
});
