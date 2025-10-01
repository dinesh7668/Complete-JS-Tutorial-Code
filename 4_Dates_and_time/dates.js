console.log("Hello");

let myDate = new Date()
console.log(myDate);

console.log(myDate.toString());  // converts date into string
console.log(myDate.toDateString());  // gives only day name and real date
console.log(myDate.toLocaleDateString());  // gives only date in local format like 9/3/2025

console.log(typeof myDate);   // date is an object in js

// for your customised date

let myCreatedDate = new Date(2025,5,14)  // months starts from 0 like 5 for june.
console.log(myCreatedDate.toDateString());


let myAnotherDate = new Date(2004,5,14,15,32,45)  // simplifies the date and time both like 6/14/2004, 3:32:45 PM
console.log(myAnotherDate.toLocaleDateString());

// we can also declare like this
let myNewDate = new Date("6,14,2004")  // in mm-dd-yyyy format
console.log(myNewDate.toLocaleDateString());
