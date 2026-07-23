import { Locator, Page } from "@playwright/test";

export class ProductDetails{

page:Page
product:Locator
price:Locator

constructor(page:Page){
    this.page=page
    this.product=this.page.locator('div h2')
    this.price=this.page.locator('div h3')

}

async getProductName(){
    const name=await this.product.textContent()
    return name
}

async getPrice(){
   const productprice= await this.price.last().textContent()
   return productprice
}

}