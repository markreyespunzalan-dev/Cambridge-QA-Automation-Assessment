import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    // Locators for checkout form fields, buttons, and confirmation message.
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private postalCodeInput: Locator;
    private continueButton: Locator;
    private finishButton: Locator;
    private confirmationMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Identify the checkout form elements using their selectors.
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.confirmationMessage = page.locator('.complete-header');
    }

    // Enters the customer's information into the checkout form.
    async enterCustomerInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    // Submits the customer information and proceeds to the order overview.
    async continueCheckout(): Promise<void> {
        await this.continueButton.click();
    }

    // Confirms and completes the order.
    async finishCheckout(): Promise<void> {
        await this.finishButton.click();
    }

    // Returns the confirmation message locator for test assertions.
    getConfirmationMessage(): Locator {
        return this.confirmationMessage;
    }
}