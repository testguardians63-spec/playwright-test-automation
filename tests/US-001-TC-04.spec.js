import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-001-TC-04
 * @requirement US-001
 * @priority High
 */
test.describe('Login Page', () => {
  test('US-001-TC-04 - User cannot log in with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the Login Page
    await loginPage.goto(testData.navigationUrl);
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: Navigate to /practice-test-login/ | Type 'student' into the Username field | Type 'wrongpassword' into the Password field | Click Submit
    await loginPage.login(testData.testDataRows[0].testValue, testData.testDataRows[1].testValue);

    // Expected: System displays an error message indicating invalid credentials
    await expect(page.locator('//div[contains(text(), "Invalid credentials")]')).toBeVisible();
  });
});