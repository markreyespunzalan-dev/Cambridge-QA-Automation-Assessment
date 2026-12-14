
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

    private inventoryTitle: Locator;
    private menuButton: Locator;
    private logoutLink: Locator;
    private loginButton: Locator;
    private addToCartButton: Locator;
    private cartBadge: Locator;
    private cartLink: Locator;

    constructor(page: Page) {
        super(page);

        this.inventoryTitle = page.locator('.title');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.loginButton = page.locator('#login-button');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    getInventoryTitle(): Locator {
        return this.inventoryTitle;
    }

    getCartBadge(): Locator {
        return this.cartBadge;
    }

    async isInventoryPageDisplayed(): Promise<boolean> {
        return await this.inventoryTitle.isVisible();
    }

    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    async isLoginPageDisplayed(): Promise<boolean> {
        return await this.loginButton.isVisible();
    }

    async addItemToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
}
