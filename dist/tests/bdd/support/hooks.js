import { BeforeAll, AfterAll, Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
let browser;
BeforeAll(async () => { browser = await chromium.launch(); });
AfterAll(async () => { await browser?.close(); });
Before(async function () { this.browser = browser; this.context = await browser.newContext(); this.page = await this.context.newPage(); });
After(async function () { await this.context.close(); });
