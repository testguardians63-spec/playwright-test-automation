import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-005-TC-03
 * @requirement US-005
 * @priority High
 */
test.describe('Success Page', () => {
  test('US-005-TC-03 - Log out control is not visible on the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the login page
    await loginPage.goto(testData.navigationUrl);
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: Navigate to the login page | Verify that a clickable element with visible text 'Log out' is not present
    await loginPage.login(testData.credentialsUsed.username, testData.credentialsUsed.password);

    // Expected: A clickable element with visible text 'Log out' is not present on the login page
    await expect(loginPage.isLogoutButtonVisible()).toBe(false);
  });
});