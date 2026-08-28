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
    this.priceLocator = page.locator('div.price.ta-price-tile');
    this.nextPageButton = page.locator('.ta-next-page');
    this.pagination = page.locator('.pagination');
  }

  async getAllPrices(): Promise<number[]> {
  const allPrices: number[] = [];
  let pageCount: number = 1; 

  while (true) {
    await this.priceLocator.first().waitFor({ state: 'visible' });
    const count = await this.priceLocator.count();
    console.log('priceLocator count:', count); 
    for (let i = 0; i < count; i++) {
      const content = await this.priceLocator.nth(i).getAttribute('content');
      console.log('content attr:', content);
      if (content) {
        const price = parseFloat(content);
        if (!isNaN(price)) {
          allPrices.push(price);
        }
      }
    }

    const hasNext = await this.nextPageButton.isVisible();

    if (!hasNext || (await this.nextPageButton.getAttribute('class'))?.includes('disabled') || pageCount >= 3) {
      break;
    }

    await waitAndClick(this.nextPageButton);
    pageCount++;
  }

  return allPrices;
}

  async verifyPriceDifference() {
    const prices = await this.getAllPrices();
    console.log(prices)
    expect(prices.length).toBeGreaterThan(0);

    const difference = PriceUtils.getDifference(prices);
    console.log(difference)

    expect(difference).toBeGreaterThan(0);
  }
}
