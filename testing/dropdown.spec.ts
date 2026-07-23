import {test,expect} from '@playwright/test'


test('dropdown testing with select',async({page})=>{

    await page.goto("https://practice.expandtesting.com/dropdown")

    await page.locator("#dropdown").selectOption("2")

    await page.locator("#elementsPerPageSelect").selectOption({value:"50"})

    await page.locator("#country").selectOption("India")

     await page.locator("#country").selectOption({value:'MM'})

      await page.locator("#country").selectOption({label:"Uganda"})

       await page.locator("#country").selectOption({index:156})


    // Multiple selct option
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#colors").selectOption(["Red","Green"])

    await page.waitForTimeout(5000)

})

test("dropdown slect with function",async({page})=>{

    await page.goto("https://practice.expandtesting.com/dropdown")
    await page.locator("#country").click()
    const allCountries=await page.locator("#country option")
    const countryCount=await allCountries.count()

    for (let i=0;i<countryCount;i++){

        const country=await allCountries.nth(i).textContent()

        if(country==="India"){
            await allCountries.nth(i).selectOption(country)
        }

    }

})