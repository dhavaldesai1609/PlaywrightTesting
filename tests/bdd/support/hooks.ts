
import { BeforeAll, AfterAll, Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import type { PwWorld } from './world';
let browser: any;
BeforeAll(async ()=>{ browser = await chromium.launch(); });
AfterAll(async ()=>{ await browser?.close(); });
Before(async function(this: PwWorld){ this.browser = browser; this.context = await browser.newContext(); this.page = await this.context.newPage(); });
After(async function(this: PwWorld){ await this.context.close(); });
