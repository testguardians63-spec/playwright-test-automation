import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-005-TC-05
 * @requirement US-005
 * @priority Medium
 */
test.describe('Success Page', () => {
  test('US-005-TC-05 - Log out control is visible on the success page with minimum username length', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate to the login page
    await loginPage.goto();

    // Step 2: Enter minimum username length and valid password
    await loginPage.login(testData['US-005-TC-05'].testDataRows[0].testValue, testData['US-005-TC-05'].credentialsUsed.password);

    // Step 3: Navigate to the success page
    // Assuming there is a method to navigate to the success page after login
    await page.goto('https://practicetestautomation.com/practice-test-success/');

    // Step 4: Verify that a clickable element with visible text 'Log out' is present
    const logoutButton = page.locator('text=Log out');
    await expect(logoutButton).toBeVisible();
    await expect(logoutButton).toBeEnabled();
  });
});