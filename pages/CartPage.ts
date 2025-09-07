import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly quantityCounterInCart: Locator;
  readonly productTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityCounterInCart = page.locator("input[data-ta='quantity-number']");
    this.productTitle = this.page.locator('[data-ta="product-title"]');
  }

  async verifyQuantityCounterInCart(): Promise<void> {
    await this.quantityCounterInCart.waitFor({ state: 'visible' });

    const counterText = await this.quantityCounterInCart.inputValue();
    const counterValue = parseInt(counterText?.replace(/\D/g, '') || '0');

    expect(counterValue).toBeGreaterThan(0);
  }

  async getProductTitle(): Promise<string> {
    return (await this.productTitle.first().textContent())?.trim() ?? '';
  }
}
