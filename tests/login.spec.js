const { test, expect } = require('@playwright/test');

test('Login Test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Enter username
  await page.fill('#user-name', 'standard_user');

  // Enter password
  await page.fill('#password', 'secret_sauce');

  // Click login
  await page.click('#login-button');

  // Assertion
  await expect(page).toHaveURL(/inventory/);
});