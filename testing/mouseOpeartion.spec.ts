import { test, expect } from '@playwright/test'


test('click and double click',async({page})=>{

await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

// right click

await page.getByText("right click me",{exact:true}).click({button:'right'})

await page.getByText("Paste",{exact:true}).click()

//duble click

await page.getByText("Double-Click Me To See Alert",{exact:true}).dblclick()

//Note:- Palywright by default handel alert


})


test("mouse hover",async({page})=>{

    await page.goto("https://www.spicejet.com/")

    await page.getByText("Travel Policies",{exact:true}).hover()

    await page.getByTestId("test-id-Tariffs").click()

    await page.waitForTimeout(4000)

})


test("scroll down",async({page})=>{

    // PW by default handel the scroll opeartion 

     await page.goto("https://testautomationpractice.blogspot.com/")

     await page.getByText("Download Files").click()

     await page.locator("#input3").fill("testing")

     await page.locator("#btn3").click()

     await page.locator("#inputText").fill("ram")



})

test("drag and drop",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const src=await page.locator('#draggable')
    const dst=await page.locator('#droppable')

    await src.dragTo(dst)

    await expect(page.locator("#droppable p")).toHaveText('Dropped!')

})