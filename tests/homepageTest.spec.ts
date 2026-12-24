import { test } from '../fixtures/pageobjectfixture';
import { expect } from '@playwright/test';


test('@smoke @regression home title test', async ({ homePage }) => {
  await homePage.goto();
  expect(await homePage.getPageTitle()).toBe('Swag Labs');
});