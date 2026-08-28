import { Locator, expect } from '@playwright/test';

export async function waitAndClick(element: Locator, force: boolean = true) {
  await element.waitFor();
  console.log(await element.count());
  await element.click({ force });
}

export async function waitAndHoover(element: Locator) {
  await element.waitFor();
  console.log(await element.count());
  await element.hover();
}
