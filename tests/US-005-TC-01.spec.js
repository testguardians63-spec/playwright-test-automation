import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-005-TC-01
 * @requirement US-005
 * @priority High
 */
test.describe('Success Page', () => {
  test('US-005-TC-01 - Log out control is visible on the success page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate to the login page
    await loginPage.goto();

    // Step 2: Enter valid username and password
    await loginPage.login(testData.credentialsUsed.username, testData.credentialsUsed.password);

    // Step 3: Navigate to the success page
    // Assuming there is a method to navigate to the success page
    await page.goto('https://practicetestautomation.com/practice-test-success/');

    // Step 4: Verify that the 'Log out' button is visible
    const logoutButton = page.locator('button:has-text("Log out")');
    await expect(logoutButton).toBeVisible();
  });
});