import { test, expect } from '@playwright/test'


test("login with valid cred", async ({ page }) => {

    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('#username').fill('student')

    await expect(page.locator('#username')).toHaveValue('student')

    await page.getByLabel('Password').fill('Password123')

    await expect(page.getByLabel('Password')).toHaveValue('Password123')

    await page.getByRole('button', { name: 'Submit' }).click()

    await expect(page.getByText('Logged In Successfully', { exact: true })).toBeVisible()

    await expect(page.getByText('Log out', { exact: true })).toBeVisible()

    await page.getByText('Log out', { exact: true }).click()





})

// Assigntment 1

test("fill form", async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form')

    await page.getByPlaceholder('First Name').fill('ram')

    await expect(page.getByPlaceholder('First Name')).toHaveValue('ram')

    await page.getByPlaceholder('Last Name').fill('Dev')

    await expect(page.getByPlaceholder('Last Name')).toHaveValue('Dev')

    await page.locator('#userEmail').fill('test@testing.com')

    await page.getByLabel('Male', { exact: true }).click()

    await expect(page.getByLabel('Male', { exact: true })).toBeChecked()

    await page.locator('#userNumber').fill('9134874234')

    await page.getByLabel('Reading').check()

    await expect(page.getByLabel('Reading')).toBeChecked()

    await page.getByRole('button', { name: 'Submit' }).click()

    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form')


})

/**
 * 
 * Get text tex value from element and perform the action
 * 
 *  textcontent()--> returnt he text value from the matching elenet even the lement is hidden
 * innertext()---> return the text value of an element
 * 
 *  >>> allTextContexts()--> get the textvalue of multiple element
 * >>> All innertext()--> get the textvalue of multiple element
 * 
*/

test('get text ', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const text = await page.locator('#header-inner div h1').textContent()
    console.log(text)

    await page.getByPlaceholder('Enter Name', { exact: true }).fill("Ram")

    const values = await page.locator('.form-check-label')
    const totalValue = await values.count()
    console.log(values)

    for (let i = 0; i < totalValue; i++) {

        const exactValue = await values.nth(i).textContent()

        switch (exactValue) {

            case "Female":

                await values.nth(i).check()

                await expect(values.nth(i)).toBeChecked()
                console.log(`>>> female radio button is checked now......`)

                break;

            case "Sunday":
                await values.nth(i).check()
                await expect(values.nth(i)).toBeChecked()
                await values.nth(i).uncheck()
                expect(await values.nth(i).isChecked()).toBeFalsy()
                console.log(`>>> Verified Sunday checkbox.........`)
                break;

            case "Friday":
                await values.nth(i).check()
                await expect(values.nth(i)).toBeChecked()
                console.log(`>>> Verified Friday checkbox.........`)
                break;
            default:
                console.log(`>>>>>>>> Nothig to show here now`)

        }
    }


    console.log("*********************************************************************")

    // Choose colos from form

    const colorElements=await page.locator("#colors option")
    const colorCount=await colorElements.count()

    for(let i =0;i<colorCount;i++){
        const cocolrtext=await colorElements.nth(i).textContent()
       console.log(`>>> The colrs are :${cocolrtext}`)
       if(cocolrtext?.trim()==="White"){
        await colorElements.nth(i).click()
       }
        
    }


})

