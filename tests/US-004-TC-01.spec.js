import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-004-TC-01
 * @requirement US-004
 * @priority Medium
 */
test.describe('Login Page', () => {
  test('US-004-TC-01 - User submits login form with both fields empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Click Submit without typing into either field
    await loginPage.goto();
    await loginPage.login('', '');

    // Step 2: Observe the URL remains on /practice-test-login/
    expect(page.url()).toBe('https://practicetestautomation.com/practice-test-login/');

    // Step 3: Observe the login page is still rendered
    expect(await loginPage.isLoaded()).toBe(true);
  });
});