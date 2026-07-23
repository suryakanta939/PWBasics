// locator related to login page
// function related to login page

import { Locator, Page } from "@playwright/test";


export class LoginPage{

// locators
page:Page
username:Locator
password:Locator
loginButton:Locator
successmsg:Locator
errormsg:Locator


// constructor

constructor(page:Page){
    this.page=page
    this.username=this.page.getByPlaceholder('email@example.com')
    this.password=this.page.locator('#userPassword')
    this.loginButton=this.page.getByRole('button', { name: 'login' })
    this.successmsg=this.page.locator('#toast-container div div')
    // this.errormsg=this.page.
}

// methods

async launchURL(url:string){

    await this.page.goto(url)
}

async loginIntoApplication(username:string,password:string){
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginButton.click()

}

async invalidLogin(username:string,incorrectpassword:string){
    await this.username.fill(username)
    await this.password.fill(incorrectpassword)
    await this.loginButton.click()

}

}