import { Page, Locator} from '@playwright/test'
export class Inventorypage {

    page: Page
    productsText: Locator
    inventoryItems: Locator

    constructor(page: Page) {
        this.page=page        
        this.productsText = page.locator('[class="title"]')
        this.inventoryItems = page.locator('[class="inventory_item"]')
    }

    async getCountOfInventoryItemsOnpage() {
        return await this.inventoryItems.count()
    }




}