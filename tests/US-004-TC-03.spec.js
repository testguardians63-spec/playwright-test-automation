import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-004-TC-03
 * @requirement US-004
 * @priority Medium
 */
test.describe('Login Page', () => {
  test('US-004-TC-03 - User submits login form with only the password filled', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the Login Page
    await loginPage.goto();
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: 1. Leave the username field empty | 2. Type 'Password123' in the password field | 3. Click Submit
    await loginPage.login('', testData['US-004-TC-03'].testDataRows[1].testValue);

    // Expected: The error element becomes visible with text 'Your username is invalid!'
    await expect(loginPage.getErrorElement()).toBeVisible();
    await expect(loginPage.getErrorElement()).toHaveText('Your username is invalid!');
  });
});