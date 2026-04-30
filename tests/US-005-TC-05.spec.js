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
  test('US-005-TC-05 - Log out control is visible with minimum length username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is logged in and on the success page
    await loginPage.goto(testData.navigationUrl);
    await loginPage.login(testData.credentialsUsed.username, testData.credentialsUsed.password);

    // Steps: Navigate to the success page | Enter minimum length username and password | Click the Log in button | Navigate to the success page | Verify that the 'Log out' button is visible
    await loginPage.login(testData.testDataRows[0].testValue, testData.testDataRows[1].testValue);

    // Expected: The 'Log out' button is visible on the success page
    await expect(loginPage.logoutButton).toBeVisible();
  });
});