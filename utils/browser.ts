
import { Page } from '@playwright/test';

export class BrowserUtils {

    static async openUrl(page: Page, url: string): Promise<void> {
        await page.goto(url);
    }

    static async getCurrentUrl(page: Page): Promise<string> {
        return page.url();
    }
}
