import { Page, Locator, expect } from '@playwright/test';
import { waitAndClick } from '../utils/helpers';

export class ShoppingPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly firstProductLink: Locator;
  readonly productTitle: Locator;
  readonly productAddToCartButton: Locator;
  readonly goToCartButton: Locator;
  readonly cartCounterInHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Wpisz czego szukasz');
    this.firstProductLink = page.locator('div.productsList__product').first();
    this.productTitle = page.locator('h1');
    this.productAddToCartButton = page.getByRole('button', { name: 'Dodaj do koszyka' }).first();
    this.goToCartButton = page.getByRole('button', { name: 'Przejdź do koszyka' }).first();
    this.cartCounterInHeader = page.locator('.empik-header-nav .indicator');
  }

  async searchAndSelectRandomProduct(searchProduct: string = 'książka'): Promise<string> {
    await this.searchInput.fill(searchProduct);
    await this.page.keyboard.press('Enter');

    await waitAndClick(this.firstProductLink);

    await this.productTitle.waitFor({ state: 'visible' });

    const productName = (await this.productTitle.textContent())?.trim() ?? 'Nieznany produkt';

    return productName;
  }

  async addProductToCart(): Promise<void> {
    await waitAndClick(this.productAddToCartButton);
  }

  async gotToCart(): Promise<void> {
    await waitAndClick(this.goToCartButton);
  }

  async verifyCartCounterInHeader(expectedCount: number): Promise<void> {
    await this.cartCounterInHeader.waitFor({ state: 'visible' });

    const counterText = await this.cartCounterInHeader.textContent();
    const counterValue = parseInt(counterText?.replace(/\D/g, '') || '0');

    expect(counterValue).toEqual(expectedCount);
  }

  async setCookie(): Promise<void> {
    await this.page.context().addCookies([
      {
        name: 'rekrutacja',
        value: '2025',
        url: this.page.url(),
      },
    ]);

    const cookies = await this.page.context().cookies();
    const recruitmentCookie = cookies.find((cookie) => cookie.name === 'rekrutacja');

    expect(recruitmentCookie).toBeDefined();
    expect(recruitmentCookie?.value).toBe('2025');
  }
}
