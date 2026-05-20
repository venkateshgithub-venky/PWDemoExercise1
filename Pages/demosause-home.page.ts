import { Page, expect, Locator } from "@playwright/test";

interface Locators {
    productsHeading: Locator;
    backPack: Locator;
    headerLinks: (LinkText: String) => Locator;
}

export class SaucedemoHomePage {
    constructor(readonly page: Page) { }

    public locators(): Locators {
        return {
            productsHeading: this.page.locator('[data-test="title"]'),
            headerLinks: (Linktext: String) => {
                return this.page.getByRole("link", { name: '{$ linkText}' });
            },
            backPack: this.page.locator('[data-test="item-4-title-link"] [data-test="inventory-item-name"]')
        }
    }};