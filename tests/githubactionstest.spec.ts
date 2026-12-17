import { test, expect } from '@playwright/test';

test('custom test', async ({ page }) => {
  await page.goto('https://saucedemo.com')
  await expect(page).toHaveTitle('Swag Labs');
});

test('custom test 2', async ({page}) => {
    await page.goto('https://saucedemo.com')
    expect(page.getByRole('button', { name: 'Login' })).toBeVisible;
});

test.describe('Custom tests in describe block', async () => {

    test('username test', async ({ page }) => {
  await page.goto('https://saucedemo.com')
  expect(page.getByPlaceholder('Username')).toBeEditable();
});

test('password test', async ({page}) => {
    await page.goto('https://saucedemo.com')
    expect(page.getByPlaceholder('Username')).toBeEditable();
});
})