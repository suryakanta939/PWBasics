import {test,expect} from '@playwright/test'
import { request } from 'node:http'




let loginAPI='https://rahulshettyacademy.com/api/ecom/auth/login'
let login_payload={"userEmail":"hexogo4831@luckfeed.com","userPassword":"Iamking@000"}
const createOrderAPI='https://rahulshettyacademy.com/api/ecom/order/create-order'
const plceOrder_payload={"orders":[{"country":"India","productOrderedId":"6960eac0c941646b7a8b3e68"}]}
let token:any

test('API testing login',async({request})=>{

       const loginResponse= await request.post(loginAPI,{
            data:login_payload
        })

      const resBody=await loginResponse.json()
      console.log(resBody)

      await expect(resBody).toHaveProperty('token')

      token=resBody.token
      console.log(`>> The auth token is :${token}`)

      // place one order

    //   const orderRes=await request.post(createOrderAPI,
    //     {
    //         data:plceOrder_payload,
    //         headers:{
    //             'authorization':token
    //         }

    //   })

    //   const statusCode=await orderRes.status()
    //   const orderResponse=await orderRes.json()

    //   console.log(`>>> The order status is ${statusCode}`)
    //   console.log(`>>> The order respsonse is ${orderResponse}`)


})

test('place order',async({request})=>{
    const orderRes=await request.post(createOrderAPI,
        {
            data:plceOrder_payload,
            headers:{
                'authorization':token
            }

      })

      const statusCode=await orderRes.status()
      const orderResponse=await orderRes.json()

      console.log(`>>> The order status is ${statusCode}`)
      console.log(orderResponse)

      const id=await orderResponse.orders
      console.log(`>>> The product id is :${id}`)
     
})