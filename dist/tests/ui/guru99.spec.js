import { test, expect } from '@playwright/test';
import { Guru99Page } from '@pages/Guru99Page';
test.describe('Guru99 Software Testing Navigation', () => {
    let guru99Page;
    test.beforeEach(async ({ page }) => {
        guru99Page = new Guru99Page(page);
    });
    test('Navigate to Software Testing page and verify content', async ({ page, browserName }) => {
        test.skip(browserName !== 'chromium', 'Run only on Chromium');
        // Step 1: Navigate to Guru99 homepage
        await test.step('Navigate to guru99.com', async () => {
            await guru99Page.goto();
            console.log('✓ Navigated to guru99.com');
        });
        // Step 2: Verify homepage loaded successfully
        await test.step('Verify homepage loaded', async () => {
            await guru99Page.verifyPageLoaded();
            console.log('✓ Homepage loaded successfully');
        });
        // Step 3: Verify page title contains Guru99
        await test.step('Verify page title', async () => {
            await guru99Page.verifyPageTitle(/Guru99/i);
            console.log('✓ Page title verified');
        });
        // Step 4: Click on Testing navigation link
        await test.step('Click on Testing link', async () => {
            await guru99Page.clickOnTesting();
            console.log('✓ Clicked on Testing link');
        });
        // Step 5: Verify Testing page loaded
        await test.step('Verify Testing page loaded', async () => {
            await guru99Page.verifyTestingPageLoaded();
            console.log('✓ Testing page loaded');
        });
        // Step 6: Click on Software Testing link
        await test.step('Click on Software Testing link', async () => {
            await guru99Page.clickOnSoftwareTesting();
            console.log('✓ Clicked on Software Testing link');
        });
        // Step 7: Verify Software Testing page loaded
        await test.step('Verify Software Testing page loaded', async () => {
            await guru99Page.verifySoftwareTestingPageLoaded();
            console.log('✓ Software Testing page loaded');
        });
        // Step 8: Verify the page contains "What is Software Testing?" text
        await test.step('Verify page contains "What is Software Testing?"', async () => {
            await guru99Page.verifyPageContainsText('What is Software Testing');
            console.log('✓ Page contains "What is Software Testing?" text');
        });
        // Step 9: Verify URL is correct
        await test.step('Verify URL contains software-testing', async () => {
            await guru99Page.verifyURLContains('software-testing');
            console.log('✓ URL verified to contain software-testing');
        });
        // Step 10: Verify main content is visible
        await test.step('Verify main content area is visible', async () => {
            const mainContent = page.locator('main, [role="main"], article, .content, body');
            await expect(mainContent.first()).toBeVisible();
            console.log('✓ Main content area is visible');
        });
        console.log('\n✅ All validations passed successfully!');
    });
});
