import { DataTable, Given, Then, When, After } from "@cucumber/cucumber";
import loginPage from "../pages/LoginPage";
import { expect } from "@playwright/test";
import { MESSAGE } from "../constants/Const";
import { CustomWorld } from "../utils/custom-world";

Given('Je suis sur la page de connexion de l\'application COMET', async function (this: CustomWorld) {
    const page = this.page!;
    const loginPageUrl = this.parameters.appurl;
    await page.goto(loginPageUrl);
});

When('Je saisis les identifiants de connexion', async function (this: CustomWorld, dataTable: DataTable) {
    const page = this.page!;
    const authenticationPage = new loginPage(page);
    const formData = dataTable.rowsHash();

    await authenticationPage.fillUsername(formData.username);
    await authenticationPage.fillPassword(formData.password);
});

When('Je clique sur le bouton Se connecter', async function (this: CustomWorld) {
    const page = this.page!;
    const authenticationPage = new loginPage(page);
    await authenticationPage.clickBtnConnection();
});

Then('Je suis redirigé vers la page d\'accueil avec l\'adresse', async function () {

});

