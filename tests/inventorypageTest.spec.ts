import {expect} from '@playwright/test'
import {test} from '../fixtures/pageobjectfixture'

test('@smoke @regression verify inventory items are available', async ({inventoryPage, loginPage}) => {
    await loginPage.gotoPage()
    await loginPage.login(process.env.EMAIL!, process.env.PASSWORD!);
    await expect(inventoryPage.productsText).toBeVisible()
    expect(await inventoryPage.getCountOfInventoryItemsOnpage()).toBeGreaterThan(1)
    expect(await inventoryPage.getCountOfInventoryItemsOnpage()).toBeLessThan(7)
})