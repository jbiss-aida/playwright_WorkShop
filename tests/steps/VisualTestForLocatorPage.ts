import { Page, Locator } from '@playwright/test';

export class VisualTestForLocatorPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async captureLocatorVisualTest(locator: string, snapshotName: string) {

        await this.page.addStyleTag({ content: '* { animation: none !important; transition: none !important; }' });
        await this.page.mouse.move(0, 0);
        await this.page.waitForTimeout(500);
       // await locator.screenshot({ path: snapshotName });
    }
}
