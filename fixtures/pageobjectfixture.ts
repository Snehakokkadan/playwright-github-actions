import {test as base} from '@playwright/test'
import {Loginpage} from '../pages/loginpage'
import {Inventorypage} from '../pages/inventorypage'
import {Homepage} from '../pages/homepage'

type PageObjectFixture = {
    loginPage: Loginpage
    inventoryPage: Inventorypage
    homePage: Homepage
}

export const test = base.extend<PageObjectFixture> ({

    loginPage: async ({page}, use) => {
        await use (new Loginpage(page))
    },
    inventoryPage: async ({page}, use) => {
        await use (new Inventorypage(page))
    },
    homePage: async ({page}, use) => {
        await use(new Homepage(page))
    }
})