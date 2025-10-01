// console.log(2 > 1);     // true
// console.log("2" > 1);   // true

// console.log(null > 0);    // false
// console.log(null == 0);   // false 
// console.log(null >= 0);   // true
// because while conversion null is converted in 0 automatically by js

// console.log(undefined > 0);      // false
// console.log(undefined == 0);     // false
// console.log(undefined >= 0);    // false

// from line no. 4 to line no. 11, we have to avoid these types of conversions  to write a clean code

// === also known as strict check

console.log("2" == 2);   // true, because "2" is converted in 2 and value is same
console.log("2" === 2);  // false, because "2" is not converted into numbers and treated as the string


// Data types summary
// types -> 2 => 1. Primitive(value type) 2.Non-Primitive(reference type)

/*1. Primitive Data Type => 7:
    1.String
    2.Number
    3.Boolean
    4.Null
    5.Undefined
    6.Symbol
    7.Big Int
*/

const score = 45;  // Number
const num = 56.34;  // also numbers no specialyy dt for decimals
const isLoggedIin = true;  //Booleans
let abc = null;  // Null
let xyz;   // Undefined


/*2. Non-Primitive ad==data types(reference type)
     Mostly the datatype of all the non-primitive data types are "object" of "function object"
    1.Arrays
    2.Objects
    3.Functions
*/

const heroes = ["spidy", "Ironman","Batman"];       // in arrays we store the values in square brackets


// objects
{                                  // while in objects the values are written in curly brackets in key value pair form
    name: "Dinesh";
    age: 21;
    roll: 1221;
}

// we can also asign an object to a variable

let myObject = {
    name: "Dinesh",
    age: 21,
    roll: 1221,
    isStudent: true
}

 
// function -> in js we can treat a fn as a variable

let myFn = function(){
    console.log("Hello World");
    
}

// for knowing the datatype of a var or somrthing we can use typeof() method
let temp = null;
const bigNum = 24434342212341314n;

console.log(typeof(temp));
console.log(typeof(bigNum));
// console.log(typeof(temp));



