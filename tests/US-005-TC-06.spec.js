import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-005-TC-06
 * @requirement US-005
 * @priority Medium
 */
test.describe('Success Page', () => {
  test('US-005-TC-06 - Log out control is visible on the success page with maximum username length', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate to the login page
    await loginPage.goto(testData.navigationUrl);

    // Step 2: Enter maximum username length and valid password
    await loginPage.login(testData.credentialsUsed.username, testData.credentialsUsed.password);

    // Step 3: Navigate to the success page
    // Assuming the login is successful and redirects to the success page

    // Step 4: Verify that a clickable element with visible text 'Log out' is present
    const logoutButton = page.locator('text=Log out');
    await expect(logoutButton).toBeVisible();
    await expect(logoutButton).toBeEnabled();
  });
});