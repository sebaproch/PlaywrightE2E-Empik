import { Page, Locator, expect } from '@playwright/test';
import PriceUtils from '../utils/PriceUtils';
import { waitAndClick } from '../utils/helpers';

export class BooksPage {
  readonly page: Page;
  readonly priceLocator: Locator;
  readonly nextPageButton: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    this.page = page;
    this.priceLocator = page.locator("//div[contains(@class,'price ta-price-tile')]");
    this.nextPageButton = page.locator('.ta-next-page');
    this.pagination = page.locator('.pagination');
  }

  async getAllPrices(): Promise<number[]> {
    let allPrices: number[] = [];

    while (true) {
      await waitAndClick(this.priceLocator.first());
      const priceElements = await this.priceLocator.allTextContents();
      const pagePrices = priceElements
        .map((price) => PriceUtils.parsePrice(price))
        .filter((num) => !isNaN(num));

      allPrices = [...allPrices, ...pagePrices];

      const hasNext = await this.nextPageButton.isVisible();

      if (!hasNext || (await this.nextPageButton.getAttribute('class'))?.includes('disabled')) {
        break;
      }

      await waitAndClick(this.nextPageButton);
    }
    return allPrices;
  }

  async verifyPriceDifference() {
    const prices = await this.getAllPrices();
    expect(prices.length).toBeGreaterThan(0);

    const difference = PriceUtils.getDifference(prices);

    expect(difference).toBeGreaterThan(0);
  }
}
