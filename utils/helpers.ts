import { Locator, expect } from '@playwright/test';

export async function waitAndClick(element: Locator, force: boolean = false) {
  await element.waitFor({ state: 'visible' });
  await expect(element).toBeVisible();
  await element.click({ force });
}

export async function waitAndHoover(element: Locator) {
  await element.waitFor({ state: 'visible' });
  await expect(element).toBeVisible();
  await element.hover();
}
