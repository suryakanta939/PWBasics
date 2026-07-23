import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ProductDetails } from '../pages/ProductDetails'

import datas from '../testdata/datadriven.json'


// const URL = "https://rahulshettyacademy.com/client/#/auth/login"
// const email = "hexogo4831@luckfeed.com"
// const password = 'Iamking@000'
// const productName = 'ZARA COAT 3'
// const addedProductAlert = 'Product Added To Cart'

let lp:LoginPage
let db:DashboardPage
let pd:ProductDetails




test.beforeEach(async ({ page }) => {
     lp = new LoginPage(page)
     db = new DashboardPage(page)
     pd = new ProductDetails(page)
     await lp.launchURL(datas[0].URL)
    await lp.loginIntoApplication(datas[0].email, datas[0].password)

})


for(let data of datas){

test(`add product to cart :${data.productName}`,{tag:'@regression'}, async ({ page }) => {

    await db.addProductToCart(data.productName)
    await expect(db.succesMsg).toContainText(data.addedProductAlert)

})

}


// test("View Product Details",{tag:'@regression'}, async ({ page }) => {
//     let price = await db.getProductPrice(productName)
//     console.log(`>>> The product price from the dashboard page is:${price}`)
//     await db.ClickOnViewProduct(productName)
//     let proName = await pd.getProductName()
//     console.log(`>>> The product name from the prodcut details page is:${proName}`)
//     await expect(proName).toBe(productName)
//     let priceinviewpage = await pd.getPrice()
//     console.log(`>>> The product price from the prodcut details page is:${priceinviewpage}`)
//     await expect(price).toBe(priceinviewpage)
// })