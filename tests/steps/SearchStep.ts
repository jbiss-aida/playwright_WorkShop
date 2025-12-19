
import { DataTable, Given, Then, When, After } from "@cucumber/cucumber";
import  SearchPage  from "../pages/SearchPage";
import { expect } from "@playwright/test";
import { data } from "../constants/Const";
import { CustomWorld } from "../utils/custom-world";





Given('I am on the webshop home', async function () {

});



When('I complete the field with {string}', async function (this: CustomWorld, dataTable: DataTable) {
    const page = this.page!;
    const formData = dataTable.rowsHash();
    const filterPage = new SearchPage(page);
    await filterPage.fillArticle(formData.article);

});



When('I click on the button {string}', async function (this: CustomWorld) {
    const page = this.page!;
    const filterPage = new SearchPage(page);
    await filterPage.clickBtnSearch();
});


Then('The article should display', async function () {


});

Then('the product price should be at least {int}', async function (this: CustomWorld, minPrice: number) {
  const page = this.page!;
  const searchPage = new SearchPage(page);

  const price = await searchPage.getProductPrice();

  expect(price).toBeGreaterThanOrEqual(minPrice);
});

