import { test, expect } from '@playwright/test'

test('handel calender', async ({ page }) => {


    await page.goto('https://demoqa.com/date-picker')

    await page.locator('#datePickerMonthYearInput').click()

    const target_moth_year='March 2027'
    const target_date='17'

    //.react-datepicker__day
    let flag = false

    while (flag === false) {

        // get the current month details
        const currentdate = await page.locator('.react-datepicker__header h2').textContent()
        console.log(`The current date is :${currentdate}`)

        if (currentdate == target_moth_year) {

            const totaldates = await page.locator('.react-datepicker__day')
            const daycount = await totaldates.count()

            for (let i = 0; i < daycount; i++) {

                const values = await totaldates.nth(i).textContent()
                if (values === target_date) {
                    totaldates.nth(i).click()
                    flag = true
                    break;
                }
            }


        } else {
            await page.locator('.react-datepicker__navigation--next').click()
        }
    }


})