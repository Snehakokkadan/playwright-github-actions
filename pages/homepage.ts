import { Page, Locator } from '@playwright/test'

export class Homepage {
    page: Page
    titleText: Locator

    constructor(page: Page) {
        this.page = page
        this.titleText = page.locator('.login_logo')
    }

    async goto() {
        await this.page.goto("./")
    }

    async getPageTitle() {
        return await this.titleText.textContent();
    }
}