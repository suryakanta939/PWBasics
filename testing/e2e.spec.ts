import { test, expect } from '@playwright/test'


test('E2Etest', async ({ page }) => {

    const email = "hexogo4831@luckfeed.com"
    const password = 'Iamking@000'
    const productName = 'iphone 13 pro'
/**
 * Login to the site and validate successfull login
*/
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')

    await page.getByPlaceholder('email@example.com').fill(email)

    await expect(page.getByPlaceholder('email@example.com')).toHaveValue(email)

    await page.locator('#userPassword').fill(password)

    await page.getByRole('button', { name: 'login' }).click()

    await expect(page.locator('#toast-container div div')).toContainText('Login Successfully')

    /*************************************************************************************/

    /**
     * 
     * list out all the avalaile itmes
     * choose the desired item and add it to the cart
    */

    

    await page.waitForTimeout(5000)
    // await page.waitForLoadState('networkidle',{timeout:5000})

    const item = await page.locator('.card-body h5 b').allTextContents()
    console.log(item)
    for (let i = 0; i < item.length; i++) {
        console.log(`All Available items are ${item[i]}`)
    }


    // get the matching product and add the selected product to cart

    const allProduct = await page.locator('.card-body h5 b')
    const productCount = await allProduct.count()

    for (let i = 0; i < productCount; i++) {

        const product = await allProduct.nth(i).textContent()

        if (product === productName) {
            // const allButtons= await page.locator('.card-body button')
            // const addtocartBtn=await allButtons.count()
            //div[h5[b[text()='iphone 13 pro']]]/button[2]

            await page.locator("//div[h5[b[text()='" + product + "']]]/button[2]").click()

            await expect(page.getByRole('alert')).toContainText('Product Added To Cart')
        }


    }

    /*************************************************************************/

    /**
     * click on cart page
     * buy the product from the cart
     * 
     * place the order by filling the details
     * Validate the order details and get the order id
    */

    //click on cart

    await page.locator("//ul[li[button[contains(text(),'HOME')]]]//li/button[contains(text(),'Cart')]").click()

    // Get the order item and purchase the order

    const itemNumber = await page.locator('.itemNumber').textContent()

    const exactitemNo = itemNumber.replace("#", "")

    console.log(`>>>The order nos is: ${exactitemNo}`)

    // validate the item name

    const items = await page.locator('.cartSection h3').allTextContents()

    console.log(`>>> items available in cart ${items}`)

    await page.getByText('Buy Now', { exact: true }).click()

    await page.getByPlaceholder('Select Country').pressSequentially('ind')

    await page.getByText('India', { exact: true }).click()

    await page.getByText('Place Order', { exact: true }).click()

    // verify successful message

    await expect(page.getByText('Order Placed Successfully', { exact: true })).toBeVisible()


    await expect(page.locator('.hero-primary')).toContainText('Thankyou for the order')

    //tbody[tr[td[h1[contains(text(),'Thankyou')]]]]//tr[3]/td/label

    const orderId = await page.locator("//tbody[tr[td[h1[contains(text(),'Thankyou')]]]]//tr[3]/td/label").textContent()

    const exactOrderID = orderId.replaceAll(" | ", "")

    console.log(`>>>The order id in confirmation page is: ${exactOrderID}`)

    /******************************************************************************************/

    /**
     * Verify the placed order detials in order history page
     * 
    */

    // click on orders and get all the order id details

    await page.getByRole('button', { name: 'ORDERS' }).click()

    const ids = await page.locator('.table tr.ng-star-inserted th').allTextContents()

    console.log(`>>> Ths id :${ids} `)

    const allIds = await page.locator('.table tr.ng-star-inserted th')

    const idCount = await allIds.count()

    for (let i = 0; i < idCount; i++) {
        const idText = await allIds.nth(i).textContent()

        if (idText === exactOrderID) {

            //tr[th[contains(text(),'6a5f86a585b8849b49ffd854')]]//td[5]/button --->view button xpath

            //tr[th[contains(text(),'6a5f86a585b8849b49ffd854')]]//td[2]---> item name xpath

            await expect(page.locator("//tr[th[contains(text(),'"+idText+"')]]//td[2]")).toContainText(productName)

            console.log(`>>> Successfully verified the place order name .............`)

            await page.locator("//tr[th[contains(text(),'"+idText+"')]]//td[5]/button").click()

            await expect(page.locator('.tagline').first()).toHaveText('Thank you for Shopping With Us')

            await expect(page.locator('.col-text').first()).toHaveText(idText)
             console.log(`>>> Successfully verified the placed order id  .............`)
            break;

        }else{
            console.log(`>>>> order not found..............`)
        }

    }


    // expect(exactOrderID).toEqual(exactitemNo)

    //    await expect(page.locator("//tbody[tr[td[h1[contains(text(),'Thankyou')]]]]//tr[3]/td/label")).toContainText(itemNumber)



})