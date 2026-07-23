import { Locator, Page } from "@playwright/test";

export class DashboardPage {

    // declare varaible

    page: Page
    allCardBody: Locator
    allPrice: Locator
    allViewBtn: Locator
    allAddToCartBtn: Locator
    succesMsg: Locator

    //constructor

    constructor(page: Page) {
        this.page = page
        this.allCardBody = this.page.locator('.card-body')
        this.allPrice = this.page.locator('.card-body div')
        this.allViewBtn = this.page.locator('.card-body button')
        this.succesMsg = this.page.getByRole('alert')

    }


    async addProductToCart(productName: string) {

        // Note : this is tradtional way to filter out one button from multiple products


        const products = await this.allCardBody

        await products.nth(0).waitFor()
        const totalProducts = await products.count()

        for (let i = 0; i < totalProducts; i++) {

            const getProductName = await products.nth(i).locator('b').textContent()
            console.log(`>>> The availabe products :${getProductName}`)
            if (getProductName === productName) {
                await products.nth(i).locator('button').last().click()
            }

        }

    }


    async ClickOnViewProduct(productName: string) {

        //Note :- this is the filter option provided by playwright to avoid the complexcity as above
        await this.allCardBody.filter({ hasText: `${productName}` }).locator('button').first().click()

    }

    async getProductPrice(productname: string) {

        const products = await this.allCardBody

        const price = await products.filter({ hasText: `${productname}` }).locator('div div').textContent()

        return price


    }




}