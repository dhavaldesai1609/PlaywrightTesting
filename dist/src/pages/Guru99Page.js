import { expect } from '@playwright/test';
export class Guru99Page {
    constructor(page) {
        this.page = page;
    }
    async goto() {
        await this.page.goto('https://www.guru99.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
    }
    async verifyPageLoaded() {
        await expect(this.page).toHaveTitle(/Guru99/i);
    }
    async clickOnTesting() {
        // Try multiple selectors to find the Testing link
        await this.page.waitForTimeout(1000); // Small delay for page stability
        const testingLink = this.page.getByRole('link', { name: /testing/i }).first();
        await testingLink.click({ timeout: 30000 });
    }
    async verifyTestingPageLoaded() {
        await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    }
    async clickOnSoftwareTesting() {
        await this.page.waitForTimeout(1000); // Small delay for page stability
        // Try to find Software Testing link
        const softwareTestingLink = this.page.getByRole('link', { name: /software[\s-]*testing/i }).first();
        await softwareTestingLink.click({ timeout: 30000 });
    }
    async verifySoftwareTestingPageLoaded() {
        await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    }
    async verifyPageContainsText(text) {
        // Look for text anywhere on the page
        const textElement = this.page.getByText(new RegExp(text, 'i'));
        await expect(textElement).toBeVisible({ timeout: 10000 });
    }
    async verifyPageTitle(titlePattern) {
        await expect(this.page).toHaveTitle(titlePattern);
    }
    async verifyURLContains(urlPart) {
        await expect(this.page).toHaveURL(new RegExp(urlPart, 'i'));
    }
}
