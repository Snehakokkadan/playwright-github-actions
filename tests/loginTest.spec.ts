import { expect } from '@playwright/test';
import { test } from '../fixtures/pageobjectfixture';


test('@smoke Valid login test', async ({ loginPage, inventoryPage }) => {

    await loginPage.gotoPage();
    await loginPage.login(process.env.EMAIL!, process.env.PASSWORD!);
    await expect(inventoryPage.productsText).toBeVisible()

});

test('@smoke Invalid login test', async ({ loginPage }) => {

    await loginPage.gotoPage();
    await loginPage.login("invalid_name", "invalid_password");
    await expect(loginPage.errorDiv).toBeVisible()
});

test('@regression Validate username and password texts present', async ({loginPage}) => {

    await loginPage.gotoPage();
    await expect(loginPage.loginUsernames).toBeVisible()
    await expect(loginPage.passwordTexts).toBeVisible()
} )