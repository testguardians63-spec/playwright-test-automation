import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-001-TC-03
 * @requirement US-001
 * @priority High
 */
test.describe('Success Page', () => {
  test('US-001-TC-03 - Success page displays the expected confirmation text', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the Login Page
    await loginPage.goto(testData.navigationUrl);
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: Navigate to /practice-test-login/ | Type 'student' into the Username field | Type 'Password123' into the Password field | Click Submit
    await loginPage.login(testData.credentialsUsed.username, testData.credentialsUsed.password);

    // Expected: Page body contains the word Congratulations and the phrase successfully logged in. A Log out button is visible
    await expect(page.locator('text=Congratulations')).toBeVisible();
    await expect(page.locator('text=successfully logged in')).toBeVisible();
    await expect(page.locator('text=Log out')).toBeVisible();
  });
});