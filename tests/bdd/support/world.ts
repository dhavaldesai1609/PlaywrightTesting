
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
export interface PwWorld extends World { browser: Browser; context: BrowserContext; page: Page; baseURL: string; }
class CustomWorld extends World implements PwWorld { browser!: Browser; context!: BrowserContext; page!: Page; baseURL: string; constructor(options:IWorldOptions){ super(options); this.baseURL = options.parameters.baseURL; } }
setWorldConstructor(CustomWorld);
