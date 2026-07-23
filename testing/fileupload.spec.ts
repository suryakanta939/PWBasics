import { test, expect } from '@playwright/test';
import path from 'path'

test("uploadfile", async ({ page }) => {

  console.log(__dirname)

  await page.goto('https://the-internet.herokuapp.com/upload')

  const file1 = path.join(__dirname, '../testdata/img1.png')

  await page.locator('#file-upload').setInputFiles(file1)

  await page.locator('#file-submit').click()

  await expect(page.locator('#uploaded-files')).toHaveText('img1.png')


})