import {Page} from '@playwright/test';

/**
 * @author Zied Hannachi
 * */
export default class BaseAction {

  public page: Page;


  constructor(page: Page) {
    this.page = page;
  }

  public async clickElements(selector: string) {
    await this.waitFor(selector);
    await this.page.click(selector);
  }

  public async fillText(selector: string, value: string) {
    await this.waitFor(selector);
    await this.page.fill(selector, value);
  }

  public async getPageTitle() {
    return this.page.title();
  }

  public async waitFor(selector: string) {
    await this.page.waitForSelector(selector);
  }

  public async getText(selector: string) {
    await this.waitFor(selector);
    return await this.page.locator(selector).textContent();
  }
}
