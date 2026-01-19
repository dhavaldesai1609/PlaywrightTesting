
import { Page, expect } from '@playwright/test';
export class LoginPage {
  constructor(private page: Page) {}
  async goto(url: string){ await this.page.goto(url); }
  async login(username: string, password: string){
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: /sign in|log in/i }).click();
  }
  async expectLoggedIn(name: string){ await expect(this.page.getByText(new RegExp(name,'i'))).toBeVisible(); }
}
