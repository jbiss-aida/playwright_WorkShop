import { expect, Locator, Page } from '@playwright/test';
import { LOCATORS } from '../locators/LoginLocators';
import BaseAction from '../utils/basePage';

export default class SearchPage extends BaseAction{

  constructor(page: Page) {
    super(page);
  }

  
public async fillArticle(article: string) {
  await this.fillText(LOCATORS.searchStore, article);
}

public async clickBtnSearch(){
  await this.clickElements(LOCATORS.btnSearch); 
}
async getProductPrice(): Promise<number> {
    const priceText = await this.page.locator('.product-price').innerText();

    // Nettoyage : "500 €" → 500
    return Number(priceText.replace(/[^\d]/g, ''));
  }
}
