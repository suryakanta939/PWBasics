import { test, expect } from '@playwright/test'




test('handel alert', async ({ page }) => {

    await page.goto("https://demoqa.com/alerts")

    await page.on('dialog', async (dialog) => {

        await console.log(dialog.message())

        await dialog.accept()
    })

    await page.locator("#alertButton").click()

})


test('dismiss alert', async ({ page }) => {

    await page.goto("https://demoqa.com/alerts")

    page.on('dialog', async (a) => {

         console.log(a.message())

         a.dismiss()
    })

    await page.locator("#confirmButton").click()

    await expect(page.locator('#confirmResult')).toContainText("Cancel")

})