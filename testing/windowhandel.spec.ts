import { test, expect } from '@playwright/test'



test("handel window", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Windows.html")

    const page1 = page.waitForEvent('popup')
    console.log(`>>> the status of popup event is ${page1}`)

    await page.locator('#Tabbed button').click()

    console.log(`>>> the status of popup event is ${page1}`)

    const newPage = await page1
    console.log(`>>> the status of new page  is ${page1}`)

    await newPage.getByText('Downloads', { exact: true }).click()

    await expect(newPage.locator("h2#bindings")).toContainText('Selenium Clients and WebDriver Language Bindings')

    await page.bringToFront()

    await page.getByText("Home", { exact: true }).click()

    await expect(page.locator("#email")).toBeVisible()

})


test("window handel", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const page1 = page.waitForEvent('popup')

    await page.getByRole('button', { name: 'New Tab' }).click()

    const newPage = await page1

    await newPage.getByText("Online Training", { exact: true }).click()

    await expect(newPage.locator('span.gradient-text').first()).toContainText('AI Powered Automation')

    await page.bringToFront()

    await page.locator('#country').selectOption({ value: 'uk' })


})



