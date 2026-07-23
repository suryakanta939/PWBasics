// codegen--> it is used generate code in PW

// npx playwright codegen

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');
  await page.getByRole('link', { name: 'Windows', exact: true }).click();
  await expect(page.getByRole('paragraph')).toContainText('If you set the target attribute to "_blank" ,');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'click' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'Downloads' }).click();
  await expect(page1.locator('#bindings')).toContainText('Selenium Clients and WebDriver Language Bindings');
  await page.getByRole('link', { name: 'Home' }).click();
  await page.locator('iframe[name="aswift_5"]').contentFrame().getByRole('button', { name: 'Close ad' }).click();
});