import { expect, Locator, Page } from '@playwright/test';
import { LOCATORS } from '../locators/LoginLocators';
import BaseAction from '../utils/basePage';

export default class LoginPage extends BaseAction{

  constructor(page: Page) {
    super(page);
  }

  public async fillUsername(username: string) {
    await this.fillText(LOCATORS.username, username);
  }
  public async fillPassword(password: string) {
    await this.fillText(LOCATORS.password, password);
  }

  public async clickBtnConnection() {
    await this.clickElements(LOCATORS.btnConnexion);
  }
 
  public async toolbarItemUser() {
    return await this.getText(LOCATORS.toolbarItemUser)
  }

}

