import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    // Locators for the login form elements.
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Identify the login form elements using their selectors.
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // Enters the username into the username field.
    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    // Enters the password into the password field.
    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    // Clicks the login button to submit the login form.
    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    // Retrieves the text displayed in the login error message.
    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.innerText();
    }

    // Performs the complete login process using the provided credentials.
    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    // Exposes the error message locator for assertions in test scripts.
    getErrorMessageLocator(): Locator {
        return this.errorMessage;
    }
}