// pure test case and assertions

import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import data from '../testdata/logindata.json'

// let url = "https://rahulshettyacademy.com/client/#/auth/login"
// const email = "hexogo4831@luckfeed.com"
// const password = 'Iamking@000'
// const invalidpassword="abc123"
// const productName = 'iphone 13 pro'
const loginSuccessMsg="Login Successfully"

let loginPage:LoginPage

// hooks in PW

test.beforeEach(async({page})=>{
loginPage=new LoginPage(page)
await loginPage.launchURL(data.URL)
})

test("Valid Login test",{tag:['@smoke','@regression']}, async ({ page }) => {

   
    await loginPage.loginIntoApplication(data.email,data.password)
    await expect(loginPage.successmsg).toHaveText(loginSuccessMsg)



})

test("Invalid Login test",{tag:'@regression'}, async ({ page }) => {

    
    await loginPage.loginIntoApplication(data.email,data.password)
    await expect(loginPage.successmsg).toBeVisible()


})