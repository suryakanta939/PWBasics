import { test, expect } from '@playwright/test'

test("frame handel", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Windows.html")

    await page.getByText("SwitchTo", { exact: true }).hover()

    await page.getByText("Frames", { exact: true }).click()

    const framepage = await page.frameLocator('#Single iframe ')

    await framepage.locator('div.col-xs-6 input').first().fill('testing')

    await expect(framepage.locator('div.col-xs-6 input').first()).toHaveValue('testing')

    await page.getByText("Home", { exact: true }).click()


})

test("inner frame handel", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Windows.html")

    await page.getByText("SwitchTo", { exact: true }).hover()

    await page.getByText("Frames", { exact: true }).click()

     await page.getByText("Iframe with in an Iframe", { exact: true }).click()

    const framepage = await page.frameLocator('#Multiple iframe ')
    const framepage1=await framepage.frameLocator('div.iframe-container iframe')

    await framepage1.locator('div.col-xs-6 input').first().fill('testing')

    await expect(framepage1.locator('div.col-xs-6 input').first()).toHaveValue('testing')

    await page.getByText("Home", { exact: true }).click()


})