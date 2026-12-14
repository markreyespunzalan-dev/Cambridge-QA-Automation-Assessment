
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    private removeButton: Locator;
    private cartItem: Locator;

    constructor(page: Page) {
        super(page);

        this.removeButton = page.locator('#remove-sauce-labs-backpack');
        this.cartItem = page.locator('.cart_item');
    }

    async removeItem(): Promise<void> {
        await this.removeButton.click();
    }

    getCartItem(): Locator {
        return this.cartItem;
    }
}
