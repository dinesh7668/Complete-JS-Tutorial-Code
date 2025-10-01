const score = 353;
console.log(score); // automatically defined number here we can also store the values of other types as string its datatype is number(a primitive)

const balance = new Number(353); // specially casted to number data type its datatype is object
console.log(balance);

// here score == balance is true
// but score === balance is not true (premitive vs object)

// some methods or properties on numbers

console.log(balance.toString().length); // after converting number to the string we can apply all the methods or pops of string on numbers.
console.log(balance.toFixed(2)); // 2 decimal points will be alloted.

let num1 = 234.8965;
console.log(num1.toPrecision(2)); //only focusses on first 2 digits and othes go to the exponential, also round off the decimal values.

let hundreds = 1000000;
console.log(hundreds.toLocaleString()); // it is used to separate the zeroes or other numbers to make them count easily. by default it is US based like hundred thousand for one lakh
console.log(hundreds.toLocaleString("en-IN")); // this will show the values in indian manner like lakhs, crores

// Maths  --->  its a library which comes with js as default
// console.log(Math);
console.log(Math.abs); // it is used to change  -ve value to +ve values (only -ve to +ve not reverse)
console.log(Math.round(4.7)); // round offs the decimal values
// we can also control round off using different methods like

console.log(Math.ceil(4.3)); // it will give the higher round off value from the number like in this case it will give 5
console.log(Math.floor(4.8)); // just opposite of the ceil fun it will take the smallest possible number after round off the number like in this case it will be 4.

console.log(Math.min(4, 3, 5, 6, 7, 3, 1)); // it returns the minimum value of the array. like in this case it will be 1

console.log(Math.max(4, 3, 5, 6, 7, 3, 1)); // it returns the max value of the given array like in this case it will 7.

// ******** Math.random **********

console.log(Math.random()); // by default it generates the random number between 0 and 1.
console.log(Math.random() * 10 + 1); // we can use some expressions to get desired interval.
let min = 10;
let max = 20;
console.log(Math.floor(Math.random() * (max - min + 1) + 10));  // generates the values only between 10 - 20 

