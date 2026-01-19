import { test, expect } from '@playwright/test';
/**
 * Example test for Guru99 website navigation and content verification
 * This test demonstrates:
 * - Page navigation and click actions
 * - Multiple validation steps throughout the flow
 * - Using test.step() for organized test reporting
 * - Proper wait strategies
 */
test.describe('Guru99 Software Testing Navigation - Example Test', () => {
    test('Navigate to Software Testing page and verify content', async ({ page, browserName }) => {
        // Skip for Firefox and WebKit to speed up testing, run only on Chromium
        test.skip(browserName !== 'chromium', 'Run only on Chromium browser');
        // ========== Step 1: Navigate to Guru99 Homepage ==========
        await test.step('1. Navigate to guru99.com homepage', async () => {
            await page.goto('https://www.guru99.com', { waitUntil: 'domcontentloaded' });
            console.log('✓ Successfully navigated to guru99.com');
        });
        // ========== Step 2: Validate Homepage Loaded ==========
        await test.step('2. Validate homepage loaded successfully', async () => {
            // Check page title
            await expect(page).toHaveTitle(/Guru99/i);
            console.log('✓ Page title contains "Guru99"');
            // Check page body is visible
            await expect(page.locator('body')).toBeVisible();
            console.log('✓ Page body is visible');
        });
        // ========== Step 3: Find and Click Testing Link ==========
        await test.step('3. Find and click on Testing link', async () => {
            // Add small delay for page stability
            await page.waitForTimeout(500);
            // Find the Testing link
            const testingLink = page.getByRole('link', { name: /testing/i }).first();
            // Validate link is visible before clicking
            await expect(testingLink).toBeVisible();
            console.log('✓ Testing link is visible');
            // Click the link
            await testingLink.click({ timeout: 30000 });
            console.log('✓ Clicked on Testing link');
        });
        // ========== Step 4: Validate Testing Page Loaded ==========
        await test.step('4. Validate Testing page loaded', async () => {
            // Wait for page to fully load
            await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
            console.log('✓ Testing page loaded');
            // Verify body content exists
            await expect(page.locator('body')).toBeVisible();
            console.log('✓ Page body is visible');
        });
        // ========== Step 5: Find and Click Software Testing Link ==========
        await test.step('5. Find and click on Software Testing link', async () => {
            // Add delay for stability
            await page.waitForTimeout(500);
            // Find Software Testing link
            const softwareTestingLink = page.getByRole('link', { name: /software[\s\-]*testing/i }).first();
            // Validate link visibility
            await expect(softwareTestingLink).toBeVisible();
            console.log('✓ Software Testing link is visible');
            // Click the link
            await softwareTestingLink.click({ timeout: 30000 });
            console.log('✓ Clicked on Software Testing link');
        });
        // ========== Step 6: Validate Software Testing Page Loaded ==========
        await test.step('6. Validate Software Testing page loaded', async () => {
            // Wait for page content to load
            await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
            console.log('✓ Software Testing page loaded');
            // Validate main content is visible
            const mainContent = page.locator('main, [role="main"], article, body');
            await expect(mainContent.first()).toBeVisible();
            console.log('✓ Page content is visible');
        });
        // ========== Step 7: Verify Page Contains Expected Text ==========
        await test.step('7. Verify page contains "What is Software Testing?" text', async () => {
            // Find the expected text on the page
            const expectedText = page.getByText(/What is Software Testing/i);
            // Validate text is visible
            await expect(expectedText).toBeVisible({ timeout: 10000 });
            console.log('✓ Page contains "What is Software Testing?" text');
        });
        // ========== Step 8: Verify URL is Correct ==========
        await test.step('8. Verify URL contains "software-testing"', async () => {
            // Validate URL contains expected path
            await expect(page).toHaveURL(/software-testing/i);
            console.log('✓ URL contains "software-testing"');
        });
        // ========== Step 9: Verify Page Title ==========
        await test.step('9. Verify page title', async () => {
            // Check the page title
            const pageTitle = await page.title();
            console.log(`✓ Page title: "${pageTitle}"`);
            // Validate title is not empty
            expect(pageTitle.length).toBeGreaterThan(0);
            console.log('✓ Page has a valid title');
        });
        // ========== Step 10: Final Content Validation ==========
        await test.step('10. Final validation - verify main content area', async () => {
            // Try to find main content markers
            const contentLocators = [
                page.locator('main'),
                page.locator('[role="main"]'),
                page.locator('article'),
                page.locator('.content')
            ];
            let foundContent = false;
            for (const locator of contentLocators) {
                const count = await locator.count();
                if (count > 0) {
                    foundContent = true;
                    console.log(`✓ Found content element: ${await locator.first().evaluate(el => el.className || el.tagName)}`);
                    break;
                }
            }
            if (!foundContent) {
                // If no specific content element found, just verify body has text
                const bodyText = await page.locator('body').textContent();
                expect(bodyText && bodyText.length > 0).toBeTruthy();
                console.log('✓ Page body contains text content');
            }
        });
        // ========== Test Summary ==========
        console.log('\n' + '='.repeat(60));
        console.log('✅ ALL VALIDATIONS PASSED SUCCESSFULLY!');
        console.log('='.repeat(60) + '\n');
    });
});
