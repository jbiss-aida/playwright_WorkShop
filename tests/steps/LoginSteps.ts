import { DataTable, Given, Then, When, After } from "@cucumber/cucumber";
import loginPage from "../pages/LoginPage";
import { expect } from "@playwright/test";
import { data } from "../constants/Const";
import { CustomWorld } from "../utils/custom-world";
import { LOCATORS } from "../locators/LoginLocators";



Given('I am on the webshop application', async function (){
    const page = this.page!;
    const loginPageUrl = this.parameters.appurl;
    await page.goto(loginPageUrl);

});

When ('I click on log in Link', async function (this: CustomWorld) {
    const page = this.page!;
    const authenticationPage = new loginPage(page);
    await authenticationPage.clickLogin();
});

When('I enter the login credentials', async function (this: CustomWorld, dataTable: DataTable) {
    const page = this.page!;
    const authenticationPage = new loginPage(page);
    const formData = dataTable.rowsHash();
    await authenticationPage.fillEmail(formData.email);
    await authenticationPage.fillPassword(formData.password);
});



When('I click on the Sign In button', async function (this: CustomWorld) {
    const page = this.page!;
    const authenticationPage = new loginPage(page);
    await authenticationPage.clickbtnLogin();
});


Then('I am redirected to the home page with the correct URL', async function (this: CustomWorld) {
  
});




