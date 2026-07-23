//objects---> it is a collection of key value pair inside {}

import data from '../testdata/logindata.json'

import dd from '../testdata/datadriven.json'

const emp={

    name:"SKS",
    ID:"ABC123",
    age:30

}

// 1 way to retrive data
console.log(emp.name)
console.log(emp.age)

// 2 way to retrive data

console.log(emp['ID'])

// read data from json file

console.log(`>>> The url is ${data.URL}`)

// read data from json array

console.log(dd)
console.log(`>>> The product name ${dd[0].productName}`)

for(let i in dd){
    console.log(dd[i].productName)
}


