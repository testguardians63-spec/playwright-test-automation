import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-006-TC-06
 * @requirement US-006
 * @priority Medium
 */
test.describe('Login Page', () => {
  test('US-006-TC-06 - Verify Password input is present and enabled (Negative)', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the Login Page
    await loginPage.goto(testData.navigationUrl);
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: Navigate to the Login Page | Verify Password input (#password) is not present | Verify Password input (#password) is not enabled
    const passwordInput = loginPage.getPasswordInput();

    // Expected: Password input (#password) is not visible and not enabled
    await expect(passwordInput).not.toBeVisible();
    await expect(passwordInput).toBeDisabled();
  });
});