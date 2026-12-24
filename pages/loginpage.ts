import {Page, Locator} from '@playwright/test';

export class Loginpage {

    page: Page;
    email: Locator
    password: Locator
    loginButton: Locator
    loginUsernames: Locator
    passwordTexts: Locator
    errorDiv : Locator

    constructor(page: Page) {
        this.page = page;
        this.email = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginButton = page.locator('[value="Login"]');
        this.loginUsernames = page.locator('#login_credentials')
        this.passwordTexts = page.locator('[class="login_password"]')
        this.errorDiv = page.locator('[data-test="error"]')
    }

    async gotoPage() {
        await this.page.goto('/');
    }

    async login(email: string, password:string) {
       await this.email.fill(email)
       await this.password.fill(password) 
       await this.loginButton.click()
    }


}