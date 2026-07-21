
// page-browser
// Fixture- Specical type of object which help us in terms of auto setup (Launch browser) and teardown(close browser)

import {test,expect} from '@playwright/test'


test("Page Fixture",async({page})=>{
    page.goto("")

})


test("browser fixture",async({browser})=>{

    // it does not launch the browser by default. to do so we need to create on one conext and page for it

    const context= await browser.newContext() // created an instance of the browser

    const page=await context.newPage() // created a new page on the browser
    const page1=await context.newPage()

    await  page.goto("https://google.com")
    await page1.goto("https://linkedin.com")




})