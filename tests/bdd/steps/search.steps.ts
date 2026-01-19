
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { PwWorld } from '../support/world';
Given('I am on the home page', async function(this: PwWorld){ await this.page.goto(this.baseURL); });
When('I open the {string} link', async function(this: PwWorld, text: string){ await this.page.getByRole('link', { name: text }).first().click(); });
Then('I should see a page title containing {string}', async function(this: PwWorld, text: string){ await expect(this.page).toHaveTitle(new RegExp(text,'i')); });
