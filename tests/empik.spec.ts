import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BooksPage } from '../pages/BooksPage';
import { ShoppingPage } from '../pages/ShoppingPage';
import { CartPage } from '../pages/CartPage';
import { Quantity } from '../enums/Quantity';

test.describe('Empik Tests', () => {
  let homePage: HomePage;
  let booksPage: BooksPage;
  let shoppingCartPage: ShoppingPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    booksPage = new BooksPage(page);
    shoppingCartPage = new ShoppingPage(page);
    cartPage = new CartPage(page);
  });

  test('Verification the title of empik.com', async () => {
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    await homePage.acceptCookies();
    await homePage.verifyPageTitle();
  });
  test('Checking the difference between the most expensive and the cheapest new book', async () => {
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    await homePage.acceptCookies();
    await homePage.openBooksMenu();
    await homePage.clickNewBooks();
    await homePage.verifyNewBooksPage();
    await booksPage.verifyPriceDifference();
  });
  test('Checking whether the selected product and quantity are actually in the basket', async () => {
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    await homePage.acceptCookies();
    const productName = await shoppingCartPage.searchAndSelectRandomProduct();
    await shoppingCartPage.addProductToCart();
    await shoppingCartPage.verifyCartCounterInHeader(Quantity.ONE);
    await shoppingCartPage.setCookie();
    await shoppingCartPage.gotToCart();
    await cartPage.verifyQuantityCounterInCart();
    const productTitleInCart = await cartPage.getProductTitle();

    expect(productName).toEqual(productTitleInCart);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test.afterAll(async ({ browser }) => {
    await browser.close();
  });
});
