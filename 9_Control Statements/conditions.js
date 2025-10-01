// const isLoggedIn = true;
// const temperature = 43;

// if( temperature < 50)
// {
//     console.log("Less than 50");

// }
// else{
//     console.log("Temp is greater than 50");

// }

// conditional operators
// <, >, =, <=, >=, !=, !==, ==, ===

// nested if else 
// let marks = 68
// if (marks < 50) {
//     console.log("Marks are below 50");
// } else if (marks < 70) {
//     console.log("Marks are below 70");
// } else if (marks < 80) {
//     console.log("Marks are below 80");
// } else {
//     console.log("Marks are out of settlled range");

// }

// logical AND (&&) and OR(||) operators

// const condition1 = true
// const condition2 = false
// if(condition1 && condition2 && 2==='2')  // when all the conditions are true
// {
//     console.log("Wow! it Worked")
// }


// let userByGoogle = true
// let userByFacebook = false
// if (userByGoogle || userByFacebook) {  // if any of them is true 
//     console.log("user is eligible to access the information")
// }

// Switch statement

// const num = 2;
// switch (num) {
//     case 1:
//         console.log("Monday")
//         break;       // without using break it executes all the following cases except default
//     case 2:
//         console.log("Tuesday")
//         break;
//     case 3:
//         console.log("Wednesday")
//         break;
//     default:
//         console.log("Others");

// }

// Truthy and falsy values
/*
 1. truthy values
   "0", 'false', " ", [], {}, function(){}

 2. Falsy values  
   false, 0, -0, BigInt, null, undefined, NaN
*/


// hoe to check if an array is empty or not

let arr = [];
if(arr.length === 0)
{
    console.log(`Array ia Empty`)
}else{
    console.log(`Array is not empty`)
}

// How to check if an object is empty or not
let obj = {};

if(Object.keys(obj).length === 0)
{
    console.log(`Object is empty`);
    
}

// Nullish coalescing operator


  vak1 = 5 ?? 45;    // value 5 will be assigned
  val2 = null ?? 10   // here 10 to manage api response
  val3 = undefined ?? 55  // same here 55
  val4 = null ?? 23 ?? 45  // here 23 will be assgned
  console.log(`${vak1}, ${val2}, ${val3}, ${val4} `)


  // Terniary operator

 // condition ? true : false

   5>3 ? console.log(`5 is greater than 2`) : console.log(`This is the else part`)  // for one liner if else conditional statements
   