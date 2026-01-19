
import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENV = process.env.ENV || 'dev';
dotenv.config({ path: path.resolve(__dirname, `./configs/${ENV}.env`) });
export default defineConfig({
  testDir: './tests',
  timeout: 120000, // 120 seconds per test (increased for API tests)
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [ ['list'], ['junit', { outputFile: 'reports/junit-playwright.xml' }], ['html', { outputFolder: 'playwright-report', open: 'never' }], ['allure-playwright'] ],
  use: { baseURL: process.env.BASE_URL || 'https://playwright.dev', trace: 'on-first-retry', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [ { name:'Chromium', use:{...devices['Desktop Chrome']} }, { name:'Firefox', use:{...devices['Desktop Firefox']} }, { name:'WebKit', use:{...devices['Desktop Safari']} }, { name:'Mobile Chrome', use:{...devices['Pixel 5']} }, { name:'Mobile Safari', use:{...devices['iPhone 12']} } ],
  outputDir: 'reports/test-results'
});
