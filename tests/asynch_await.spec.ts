import {test,expect} from '@playwright/test'

test("Login",async function({page}){

   await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

})

// async--> it's written in function level

// Await:- it's written in step level

// js/ TS are async in nature ands pure js/ts scripts handel interanlly to run the code in synchronous 
//  and when it 's integrated with third party to tool, the aysnch nature can't handel intennally . to make it synchronus 
// async is written in fubction level and await is written in step level
// await is to wait the steps to be comepleted 