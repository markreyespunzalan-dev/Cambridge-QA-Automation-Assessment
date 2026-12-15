import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

    // Locators for inventory page elements and actions.
    private inventoryTitle: Locator;
    private menuButton: Locator;
    private logoutLink: Locator;
    private loginButton: Locator;
    private addToCartButton: Locator;
    private cartBadge: Locator;
    private cartLink: Locator;

    constructor(page: Page) {
        super(page);

        // Identify the inventory page elements using their selectors.
        this.inventoryTitle = page.locator('.title');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.loginButton = page.locator('#login-button');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    // Returns the inventory page title locator for test assertions.
    getInventoryTitle(): Locator {
        return this.inventoryTitle;
    }

    // Returns the cart badge locator to check the number of items.
    getCartBadge(): Locator {
        return this.cartBadge;
    }

    // Checks whether the inventory page title is visible.
    async isInventoryPageDisplayed(): Promise<boolean> {
        return await this.inventoryTitle.isVisible();
    }

    // Opens the menu and selects the logout option.
    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    // Checks whether the login button is visible after logout.
    async isLoginPageDisplayed(): Promise<boolean> {
        return await this.loginButton.isVisible();
    }

    // Adds the Sauce Labs Backpack to the shopping cart.
    async addItemToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    // Opens the shopping cart page.
    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
}