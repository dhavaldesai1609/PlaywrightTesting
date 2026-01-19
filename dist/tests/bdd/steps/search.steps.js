import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
Given('I am on the home page', async function () { await this.page.goto(this.baseURL); });
When('I open the {string} link', async function (text) { await this.page.getByRole('link', { name: text }).first().click(); });
Then('I should see a page title containing {string}', async function (text) { await expect(this.page).toHaveTitle(new RegExp(text, 'i')); });
