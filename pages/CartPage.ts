import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    // Locators for the remove button and cart items.
    private removeButton: Locator;
    private cartItem: Locator;

    constructor(page: Page) {
        super(page);

        // Identify the remove button for the Sauce Labs Backpack.
        this.removeButton = page.locator('#remove-sauce-labs-backpack');

        // Locate all items displayed in the shopping cart.
        this.cartItem = page.locator('.cart_item');
    }

    // Removes the selected item from the shopping cart.
    async removeItem(): Promise<void> {
        await this.removeButton.click();
    }

    // Returns the cart item locator for test assertions.
    getCartItem(): Locator {
        return this.cartItem;
    }
}