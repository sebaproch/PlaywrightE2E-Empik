import { Page, Locator, expect } from '@playwright/test';
import { waitAndClick, waitAndHoover } from '../utils/helpers';

export class HomePage {
  readonly page: Page;
  readonly booksLink: Locator;
  readonly newBooksLink: Locator;
  readonly newBooksHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.booksLink = this.page
      .getByRole('main')
      .locator('li.nav-categories__item--expandable >> a.nav-categories__link[title="Książki"]');
    this.newBooksLink = this.page
      .getByRole('main')
      .locator('li.nav-categories__item--expandable')
      .filter({ has: this.page.locator('a.nav-categories__link[title="Książki"]') })
      .locator('a.nav-subcategories__link[title="Nowości"]');
    this.newBooksHeading = page.getByRole('heading', { name: 'Nowości z kategorii Książki' });
  }

  async navigateToHomePage() {
    await this.page.goto('https://www.empik.com');
  }

  async verifyPageTitle() {
    await expect(this.page).toHaveTitle(/Empik/);
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async acceptCookies() {
    try {
      const cookiesBanner = this.page.locator('button', { hasText: 'Zaakceptuj zgody' }).first();
      await cookiesBanner.waitFor({ timeout: 5000 });
      if (await cookiesBanner.isVisible()) {
        await cookiesBanner.click();
      }
    } catch {
      /* continue */
    }
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async openBooksMenu() {
    await waitAndHoover(this.booksLink);
  }

  async clickNewBooks() {
    await waitAndClick(this.newBooksLink, true);
  }

  async verifyNewBooksPage() {
    await this.newBooksHeading.waitFor();
    await expect(this.newBooksHeading).toBeVisible();
    await expect(this.newBooksHeading).toHaveText('Nowości z kategorii Książki');
  }
}
