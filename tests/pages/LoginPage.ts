import { expect, Locator, Page } from '@playwright/test';
import { LOCATORS } from '../locators/LoginLocators';
import BaseAction from '../utils/basePage';

export default class LoginPage extends BaseAction{

  constructor(page: Page) {
    super(page);
  }

public async clickLogin() {
  await this.clickElements(LOCATORS.login);
}
public async fillEmail(email: string) {
  await this.fillText(LOCATORS.email, email);
}
public async fillPassword(password: string) {
  await this.fillText(LOCATORS.password, password);
}
public async clickbtnLogin(){
  await this.clickElements(LOCATORS.btnLogin);
}
  

}

