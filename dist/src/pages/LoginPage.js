import { expect } from '@playwright/test';
export class LoginPage {
    constructor(page) {
        this.page = page;
    }
    async goto(url) { await this.page.goto(url); }
    async login(username, password) {
        await this.page.getByLabel('Username').fill(username);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', { name: /sign in|log in/i }).click();
    }
    async expectLoggedIn(name) { await expect(this.page.getByText(new RegExp(name, 'i'))).toBeVisible(); }
}
