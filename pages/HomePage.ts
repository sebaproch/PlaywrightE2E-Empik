import { Page, Locator, expect } from '@playwright/test';
import { waitAndClick, waitAndHoover } from '../utils/helpers';

export class HomePage {
  readonly page: Page;
  readonly booksLink: Locator;
  readonly arrowBooksLink: Locator;
  readonly newBooksLink: Locator;
  readonly newBooksHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.booksLink = this.page
      //.getByRole('main')
      //.locator('li.nav-categories__item--expandable >> a.nav-categories__link[title="Książki"]');
      .locator('a.nav-categories__link', { hasText: 'Książki' })
    this.arrowBooksLink = this.page
      // .getByRole('main')
      // .locator('li.nav-categories__item--expandable')
      // .filter({ has: this.page.locator('a.nav-categories__link[title="Książki"]') })
      // .locator('a.nav-subcategories__link[title="Nowości"]');
      
      .locator('a.nav-subcategories__link.nav-subcategories__link--header', { hasText: 'Książki' }).first()
    this.newBooksLink = this.page 
    //page.getByRole('heading', { name: 'Nowości z kategorii Książki' });
      .locator('ul.asideMenu a[href="/nowosci/ksiazki"]', { hasText: 'Nowości' })
    this.newBooksHeading = this.page
    .getByRole('heading', { name: 'Nowości z kategorii Książki', exact: true })
  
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
    await waitAndClick(this.arrowBooksLink);
  }

  async clickNewBooks() {
    await waitAndClick(this.newBooksLink, true);
  }

  async verifyNewBooksPage() {
    await this.newBooksHeading.waitFor({ state: 'visible' });
    await expect(this.newBooksHeading).toBeVisible();
    await expect(this.newBooksHeading).toHaveText('Nowości z kategorii Książki');
  }
}
