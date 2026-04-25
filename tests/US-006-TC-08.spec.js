import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const testData = JSON.parse(readFileSync(join(__dirname, '../fixtures/test-data.json'), 'utf8'));

/**
 * @tcId US-006-TC-08
 * @requirement US-006
 * @priority Low
 */
test.describe('Login Page', () => {
  test('US-006-TC-08 - Verify Page title is incorrect (Negative)', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Preconditions: User is on the Login Page
    await loginPage.goto(testData.navigationUrl);
    await expect(loginPage.isLoaded()).toBe(true);

    // Steps: Navigate to the Login Page | Verify browser document.title does not contain 'Test Login'
    const title = await page.title();
    expect(title).not.toContain('Test Login');
  });
});