import { Page } from '@playwright/test';

export class BasePage {

    // Stores the Playwright Page instance used to interact with the browser.
    protected page: Page;

    // Receives the browser page from the test or another page object.
    constructor(page: Page) {
        this.page = page;
    }

    // Navigates the browser to the specified URL.
    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }
}